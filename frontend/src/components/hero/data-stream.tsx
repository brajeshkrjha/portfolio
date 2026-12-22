"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Loads the 3D stream and fades it in once its first frame is drawn. The poster
 * only shows when 3D can't run: its blocks sit elsewhere, so blending the two
 * looks scrambled.
 */
export function DataStream({ poster }: { poster: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;

    const start = async () => {
      try {
        const { startStream } = await import("./stream-scene");
        if (cancelled || !canvasRef.current) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        stop = startStream(canvasRef.current, { still });
        setState("ready");
      } catch {
        if (!cancelled) setState("failed");
      }
    };
    start();

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div className="absolute inset-0">
      {state === "failed" ? (
        poster
      ) : (
        <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 size-full transition-opacity duration-500 ${state === "ready" ? "opacity-100" : "opacity-0"}`} />
      )}
      <noscript>{poster}</noscript>
    </div>
  );
}
