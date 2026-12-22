"use client";

import Link from "next/link";
import { useState } from "react";
import { TechMark } from "@/components/ui/tech-mark";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { categories, technologies } from "@/content/skills";

/** Highlight filters: the current employer, then each earlier project. */
const filters = [
  { id: null, name: "Everything" },
  { id: site.employer, name: site.employer },
  ...projects.filter((p) => p.employer !== site.employer).map((p) => ({ id: p.slug, name: p.name })),
];

export function StackExplorer() {
  const [selectedId, setSelectedId] = useState("pyspark");
  const [filter, setFilter] = useState<string | null>(null);
  const selected = technologies.find((t) => t.id === selectedId)!;
  const usedIn = projects.filter((p) => selected.projects?.includes(p.slug));

  return (
    <div>
      <div role="group" aria-label="Highlight technologies by employer or project" className="mb-7 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f.name} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)} className="min-h-11 rounded-md border border-line px-4 text-muted transition-colors hover:text-ink aria-pressed:border-ready aria-pressed:text-ink">
            {f.name}
          </button>
        ))}
      </div>

      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[1fr_19rem]">
        <div className="order-2 divide-y divide-line border-y border-line lg:order-1">
          {categories.map((category) => (
            <div key={category} className="grid gap-x-6 gap-y-3 py-4 md:grid-cols-[11rem_1fr]">
              <h2 className="pt-2 font-semibold">{category}</h2>
              <ul className="flex flex-wrap gap-2">
                {technologies.filter((t) => t.category === category).map((tech) => {
                  const dim = filter && tech.usedAt !== filter && !tech.projects?.includes(filter);
                  return (
                    <li key={tech.id}>
                      <button
                        type="button"
                        aria-pressed={tech.id === selectedId}
                        onClick={() => setSelectedId(tech.id)}
                        className={`flex min-h-11 items-center gap-2.5 rounded-md border border-line bg-surface py-1.5 pl-2 pr-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-flow aria-pressed:border-ready aria-pressed:shadow-[0_0_24px_-8px_var(--ready)] ${dim ? "opacity-35 saturate-0" : ""}`}
                      >
                        <TechMark tech={tech} />
                        {tech.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <aside aria-live="polite" className="panel order-1 self-start p-5 max-lg:min-h-48 lg:sticky lg:top-24 lg:order-2">
          <div className="flex items-center gap-3"><TechMark tech={selected} /><h2 className="type-card">{selected.name}</h2></div>
          <p className="mt-3 text-lg">{selected.use}</p>
          {selected.usedAt && <p className="mt-4 border-t border-line pt-3"><span className="block text-sm text-muted">Used at</span>{selected.usedAt}</p>}
          {usedIn.length > 0 && (
            <div className="mt-4 border-t border-line pt-3">
              <p className="text-sm text-muted">Used in</p>
              <ul>{usedIn.map((p) => <li key={p.slug}><Link href={`/work/${p.slug}`} className="inline-block py-1.5 font-medium text-ready hover:underline">{p.name}</Link></li>)}</ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
