import { Section } from "@/components/ui/section";
import { cloudAreas, currentCloud } from "@/content/cloud";
import type { DataState } from "@/content/types";

const tone: Record<DataState, string> = { raw: "border-t-raw", flow: "border-t-flow", ready: "border-t-ready" };

function Services({ items }: { items: string[] }) {
  return <p className="text-lg font-semibold">{items.join(", ")}</p>;
}

function Band({ title, services, detail }: { title: string; services: string[]; detail: string }) {
  return (
    <div className="grid gap-x-8 gap-y-1 rounded-md border border-dashed border-line bg-surface px-5 py-4 md:grid-cols-[13rem_1fr_1.2fr] md:items-baseline">
      <h4 className="text-muted">{title}</h4>
      <Services items={services} />
      <p className="text-muted">{detail}</p>
    </div>
  );
}

/** Read it like an infrastructure diagram: the data path sits inside its controls. */
export function Cloud() {
  return (
    <Section id="cloud" heading="How I work in the cloud" className="border-t border-line bg-surface/50">
      <div className="reveal mb-14 grid gap-x-14 gap-y-4 border-l-4 border-ready pl-6 lg:grid-cols-2 lg:items-center">
        <div>
          <h3 className="type-card">{currentCloud.title}</h3>
          <p className="mt-2 max-w-[60ch] text-lg">{currentCloud.detail}</p>
        </div>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
          {currentCloud.services.map((s) => (
            <div key={s.area}><dt className="text-sm text-muted">{s.area}</dt><dd className="font-semibold">{s.name}</dd></div>
          ))}
        </dl>
      </div>
      <h3 className="type-card">Before: a data lake on AWS</h3>
      <p className="mt-2 mb-6 max-w-[62ch] text-lg text-muted">Data moves left to right. Security wraps it, orchestration drives it, and code underneath builds all of it.</p>
      <div className="reveal space-y-3 rounded-panel border border-line bg-bg p-3 md:p-5">
        <Band {...cloudAreas.security} />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cloudAreas.path.map((area) => (
            <li key={area.title} className={`rounded-md border border-t-4 border-line bg-surface p-5 transition-transform duration-200 hover:-translate-y-1 ${tone[area.state]}`}>
              <h4 className="text-muted">{area.title}</h4>
              <Services items={area.services} />
              <p className="mt-2 text-muted">{area.detail}</p>
            </li>
          ))}
        </ol>
        <Band {...cloudAreas.orchestration} />
        <div className="grid gap-3 md:grid-cols-3">
          {cloudAreas.foundation.map((area) => (
            <div key={area.title} className="rounded-md bg-raised p-5">
              <h4 className="text-muted">{area.title}</h4>
              <Services items={area.services} />
              <p className="mt-2 text-muted">{area.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
