"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { PipelineDiagram } from "@/components/diagram/pipeline-diagram";
import { patterns } from "@/content/architecture";

export function PatternExplorer() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const pattern = patterns[index];

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + patterns.length) % patterns.length;
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Architecture patterns" onKeyDown={onKeyDown} className="flex gap-1 overflow-x-auto border-b border-line">
        {patterns.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${p.id}`}
            aria-selected={i === index}
            aria-controls="pattern-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className="min-h-12 whitespace-nowrap border-b-2 border-transparent px-4 text-lg text-muted transition-colors -outline-offset-2 hover:text-ink aria-selected:border-ready aria-selected:text-ink"
          >
            {p.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="pattern-panel" aria-labelledby={`tab-${pattern.id}`} className="pt-6">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <p className="max-w-[60ch] text-lg"><span className="font-semibold">Use it when:</span> {pattern.when}</p>
          <p className="text-muted">{pattern.basis === "practice" ? "I've built this at work" : "Studied, not yet run in production"}</p>
        </div>
        <PipelineDiagram key={pattern.id} diagram={pattern.diagram} />
      </div>
    </div>
  );
}
