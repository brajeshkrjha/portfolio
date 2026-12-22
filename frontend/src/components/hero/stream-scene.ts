import {
  BoxGeometry, BufferGeometry, Color, EdgesGeometry, Group, InstancedBufferAttribute, InstancedBufferGeometry,
  LineBasicMaterial, LineSegments, Mesh, PerspectiveCamera, Scene, ShaderMaterial, Vector2, WebGLRenderer,
} from "three";

const LANES_Y = 7;
const LANES_Z = 2;

/**
 * Every block's motion is computed in the vertex shader from its seed and the
 * clock, so the CPU only updates a few uniforms per frame.
 */
const vertexShader = /* glsl */ `
  attribute vec4 aSeed;
  attribute vec3 aLane; // row (0-1), y, z
  uniform float uTime, uSpan, uDepth;
  uniform vec2 uPointer;
  uniform vec3 uRaw, uFlow, uReady;
  varying vec3 vColor;
  varying vec3 vNormal2;

  mat3 rotation(vec3 a) {
    vec3 s = sin(a), c = cos(a);
    return mat3(c.y*c.z, c.y*s.z, -s.y,
      s.x*s.y*c.z-c.x*s.z, s.x*s.y*s.z+c.x*c.z, s.x*c.y,
      c.x*s.y*c.z+s.x*s.z, c.x*s.y*s.z-s.x*c.z, c.x*c.y);
  }

  void main() {
    float t = fract(aLane.x + uTime * 0.028);
    float order = smoothstep(0.38, 0.56, t);
    float loose = 1.0 - order;

    vec3 rawPos = vec3((aSeed.w - 0.5) * 3.2, (aSeed.y - 0.5) * 3.3 + sin(uTime * 0.5 + aSeed.z * 6.28) * 0.22, (aSeed.z - 0.5) * 3.0);
    vec3 readyPos = vec3(0.0, aLane.yz);
    vec3 center = mix(rawPos, readyPos, order);
    center.x += mix(-uSpan, uSpan, t);

    vec2 away = center.xy - uPointer;
    center.xy += normalize(away + 0.0001) * loose * 0.7 * exp(-dot(away, away) * 0.8);

    vec3 looseSize = vec3(mix(0.07, 0.34, aSeed.w * aSeed.w));
    vec3 size = mix(looseSize, vec3(0.27 * uSpan / 9.0, 0.2, 0.27), order);
    size *= smoothstep(0.0, 0.07, t) * (1.0 - smoothstep(0.94, 1.0, t));

    mat3 turn = rotation((aSeed.xyz * 6.28 + uTime * 0.35 * (aSeed.zxy - 0.3)) * loose);
    vNormal2 = turn * normal;
    vColor = mix(mix(uRaw, uFlow, smoothstep(0.28, 0.48, t)), uReady, smoothstep(0.5, 0.6, t));
    // Shade each lane slightly differently so columns read as columns.
    vColor *= mix(1.0, (aLane.z > 0.0 ? 1.0 : uDepth) * (0.8 + 0.2 * step(0.5, fract(aLane.y / 0.86 + 0.25))), order);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(center + turn * (position * size), 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying vec3 vNormal2;
  void main() {
    float light = 0.62 + 0.38 * max(dot(normalize(vNormal2), normalize(vec3(-0.3, 0.8, 0.6))), 0.0);
    gl_FragColor = vec4(vColor * light, 1.0);
    #include <colorspace_fragment>
  }
`;

/** Starts the scene on a canvas and returns a function that tears it down. */
export function startStream(canvas: HTMLCanvasElement, options: { still: boolean }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  const scene = new Scene();
  const camera = new PerspectiveCamera(20, 1, 0.1, 80);

  const box = new BoxGeometry(1, 1, 1);
  const geometry = new InstancedBufferGeometry();
  geometry.index = box.index;
  geometry.setAttribute("position", box.getAttribute("position"));
  geometry.setAttribute("normal", box.getAttribute("normal"));

  const rows = 46;
  const count = rows * LANES_Y * LANES_Z;
  const seeds = new Float32Array(count * 4).map(() => Math.random());
  const lanes = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const lane = i % (LANES_Y * LANES_Z);
    lanes[i * 3] = Math.floor(i / (LANES_Y * LANES_Z)) / rows;
    lanes[i * 3 + 1] = ((lane % LANES_Y) - (LANES_Y - 1) / 2) * 0.43;
    lanes[i * 3 + 2] = (Math.floor(lane / LANES_Y) - (LANES_Z - 1) / 2) * 1.5;
  }
  geometry.setAttribute("aSeed", new InstancedBufferAttribute(seeds, 4));
  geometry.setAttribute("aLane", new InstancedBufferAttribute(lanes, 3));
  geometry.instanceCount = count;

  const uniforms = {
    uTime: { value: 12 },
    uSpan: { value: 9 }, // Half the length of the stream.
    uDepth: { value: 0.5 }, // Brightness of the back row.
    uPointer: { value: new Vector2(99, 99) },
    uRaw: { value: new Color() },
    uFlow: { value: new Color() },
    uReady: { value: new Color() },
  };
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms });
  const stream = new Mesh(geometry, material);
  stream.frustumCulled = false;

  const gateMaterial = new LineBasicMaterial({ transparent: true, opacity: 0.8 });
  const gate = new Group();
  const frames: BufferGeometry[] = [];
  for (const x of [-0.5, 0, 0.5]) {
    const frame = new EdgesGeometry(new BoxGeometry(0.06, 3.3, 2.4));
    const lines = new LineSegments(frame, gateMaterial);
    lines.position.x = x;
    frames.push(frame);
    gate.add(lines);
  }
  scene.add(stream, gate);

  const readColors = () => {
    const css = getComputedStyle(document.documentElement);
    uniforms.uRaw.value.set(css.getPropertyValue("--block-raw").trim());
    uniforms.uFlow.value.set(css.getPropertyValue("--block-flow").trim());
    uniforms.uReady.value.set(css.getPropertyValue("--block-ready").trim());
    uniforms.uDepth.value = Number(css.getPropertyValue("--block-depth"));
    gateMaterial.color.copy(uniforms.uFlow.value);
  };

  const pointer = new Vector2(0, 0);
  const view = { width: 17, height: 4 };
  let frame = 0;
  let last = 0;
  let visible = true;

  const render = () => {
    camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.05;
    camera.position.y += (1.5 + pointer.y * 0.4 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };
  const tick = (now: number) => {
    uniforms.uTime.value += Math.min((now - last) / 1000, 0.05);
    last = now;
    render();
    frame = requestAnimationFrame(tick);
  };
  const play = () => {
    cancelAnimationFrame(frame);
    if (options.still || !visible || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    // Fit the stream's height first, then stretch it to reach both edges.
    view.width = Math.max(11, 4.1 * camera.aspect);
    view.height = view.width / camera.aspect;
    uniforms.uSpan.value = Math.max(9, view.width * 0.52);
    camera.position.z = view.height / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.updateProjectionMatrix();
    render();
  };

  const onPointer = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -(((event.clientY - bounds.top) / bounds.height) * 2 - 1));
    uniforms.uPointer.value.set((pointer.x * view.width) / 2, (pointer.y * view.height) / 2);
    pointer.clampScalar(-1, 1);
  };

  const sizeObserver = new ResizeObserver(resize);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });
  const themeObserver = new MutationObserver(() => {
    readColors();
    render();
  });

  readColors();
  camera.position.y = 1.5;
  resize();
  sizeObserver.observe(canvas);
  viewObserver.observe(canvas);
  themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  document.addEventListener("visibilitychange", play);
  if (!options.still) window.addEventListener("pointermove", onPointer, { passive: true });

  return () => {
    cancelAnimationFrame(frame);
    sizeObserver.disconnect();
    viewObserver.disconnect();
    themeObserver.disconnect();
    document.removeEventListener("visibilitychange", play);
    window.removeEventListener("pointermove", onPointer);
    frames.forEach((item) => item.dispose());
    gateMaterial.dispose();
    material.dispose();
    geometry.dispose();
    box.dispose();
    renderer.dispose();
  };
}
