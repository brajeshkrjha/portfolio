"use client";

import { animate, createMotionPath } from "animejs";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { DataState, Diagram, DiagramEdge, DiagramNode } from "@/content/types";

const nodeStyle: Record<DataState, string> = {
  raw: "border-raw/60 aria-pressed:border-raw aria-pressed:bg-raw/15",
  flow: "border-flow/60 aria-pressed:border-flow aria-pressed:bg-flow/15",
  ready: "border-ready/60 aria-pressed:border-ready aria-pressed:bg-ready/15",
};
const nameColor: Record<DataState, string> = { raw: "text-raw", flow: "text-flow", ready: "text-ready" };
const dotColor: Record<DataState, string> = { raw: "fill-raw", flow: "fill-flow", ready: "fill-ready" };

/** Must match the @4xl container breakpoint used for node positions below. */
const WIDE = 896;

type Size = { width: number; height: number };

function edgeShape(from: DiagramNode, to: DiagramNode, { width, height }: Size) {
  const wide = width >= WIDE;
  const point = (n: DiagramNode) => (wide ? [(n.x / 100) * width, (n.y / 100) * height] : [(n.y / 100) * width, (n.x / 100) * height]);
  const [x1, y1] = point(from);
  const [x2, y2] = point(to);
  const straight = Math.abs(x2 - x1) < 2 || Math.abs(y2 - y1) < 2;
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  const d = straight
    ? `M${x1} ${y1}L${x2} ${y2}`
    : wide
      ? `M${x1} ${y1}C${midX} ${y1} ${midX} ${y2} ${x2} ${y2}`
      : `M${x1} ${y1}C${x1} ${midY} ${x2} ${midY} ${x2} ${y2}`;
  const slopeX = straight || wide ? x2 - x1 : 2 * (x2 - x1);
  const slopeY = straight || !wide ? y2 - y1 : 2 * (y2 - y1);
  return { d, midX, midY, angle: (Math.atan2(slopeY, slopeX) * 180) / Math.PI, length: Math.hypot(x2 - x1, y2 - y1) };
}

function Edges({ diagram, size, selected }: { diagram: Diagram; size: Size; selected: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));

  // Move one packet along each data edge, only while the diagram is on screen.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const runs = [...svg.querySelectorAll<SVGPathElement>("path[data-flow]")].map((path) => {
      const packet = path.parentElement!.querySelector<SVGRectElement>("[data-packet]")!;
      const { translateX, translateY } = createMotionPath(path);
      packet.style.opacity = "1";
      return animate(packet, { translateX, translateY, duration: 900 + path.getTotalLength() * 9, ease: "linear", loop: true, autoplay: false });
    });
    const observer = new IntersectionObserver(([entry]) => runs.forEach((run) => (entry.isIntersecting ? run.play() : run.pause())));
    observer.observe(svg);
    return () => {
      observer.disconnect();
      runs.forEach((run) => run.revert());
    };
  }, [diagram, size]);

  return (
    <svg ref={svgRef} aria-hidden="true" width={size.width} height={size.height} viewBox={`0 0 ${size.width} ${size.height}`} className="absolute inset-0">
      {diagram.edges.map((edge: DiagramEdge) => {
        const from = byId.get(edge.from)!;
        const to = byId.get(edge.to)!;
        const shape = edgeShape(from, to, size);
        const control = edge.kind === "control";
        const active = selected === edge.from || selected === edge.to;
        return (
          <g key={`${edge.from}-${edge.to}`} className={`transition-colors ${active ? "text-ink" : "text-muted/55"}`}>
            <path d={shape.d} data-flow={control ? undefined : ""} fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeDasharray={control ? "4 5" : undefined} />
            <path d="M-4 -4.500L4 0L-4 4.500Z" fill="currentColor" transform={`translate(${shape.midX} ${shape.midY}) rotate(${shape.angle})`} />
            {!control && <rect data-packet="" x={-4.500} y={-4.500} width={9} height={9} rx={1.500} className={dotColor[from.state]} style={{ opacity: 0 }} />}
          </g>
        );
      })}
    </svg>
  );
}

export function PipelineDiagram({ diagram }: { diagram: Diagram }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [selectedId, setSelectedId] = useState(diagram.nodes[0].id);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width: Math.round(width), height: Math.round(height) });
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const selected = diagram.nodes.find((n) => n.id === selectedId) ?? diagram.nodes[0];
  const label = (id: string) => diagram.nodes.find((n) => n.id === id)?.label;
  const inputs = diagram.edges.filter((e) => e.to === selected.id).map((e) => label(e.from));
  const outputs = diagram.edges.filter((e) => e.from === selected.id).map((e) => label(e.to));

  return (
    <div className="panel @container overflow-hidden">
      <div role="group" aria-label={`${diagram.title}. Select a step for details.`} className="p-2 @4xl:p-4">
        <div ref={frameRef} className="relative h-[40rem] @4xl:h-80">
          {size && <Edges diagram={diagram} size={size} selected={selected.id} />}
          {diagram.nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              aria-pressed={node.id === selected.id}
              onClick={() => setSelectedId(node.id)}
              style={{ "--x": `${node.x}%`, "--y": `${node.y}%` } as CSSProperties}
              className={`absolute left-(--y) top-(--x) w-[8.75rem] -translate-1/2 rounded-md border bg-raised bg-clip-padding text-left transition-colors @4xl:left-(--x) @4xl:top-(--y) @4xl:w-[9.25rem] ${nodeStyle[node.state]}`}
            >
              <span className="block rounded-md bg-raised px-3 py-2.5">
                <span className="block text-[0.95rem] font-semibold leading-tight">{node.label}</span>
                {node.tech && <span className={`mt-1 block text-sm leading-tight ${nameColor[node.state]}`}>{node.tech}</span>}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="grid gap-x-10 gap-y-4 border-t border-line p-5 @2xl:grid-cols-[1fr_1fr_auto] @2xl:p-6">
        <div>
          <h4 className={`font-semibold ${nameColor[selected.state]}`}>{selected.label}</h4>
          <p className="mt-1">{selected.role}</p>
        </div>
        <div>
          <h4 className="font-semibold">Watch for</h4>
          <p className="mt-1 text-muted">{selected.watch}</p>
        </div>
        <dl className="text-sm text-muted @2xl:max-w-52">
          {inputs.length > 0 && <div><dt className="inline font-semibold text-ink">From </dt><dd className="inline">{inputs.join(", ")}</dd></div>}
          {outputs.length > 0 && <div className="mt-1"><dt className="inline font-semibold text-ink">To </dt><dd className="inline">{outputs.join(", ")}</dd></div>}
        </dl>
      </div>
    </div>
  );
}
