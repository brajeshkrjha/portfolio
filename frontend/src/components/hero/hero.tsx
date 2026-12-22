import { ArrowRight, FileText, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { MediaSlot } from "@/components/ui/media-slot";
import { portrait, site } from "@/content/site";
import { getYearsSince } from "@/lib/years";
import { DataStream } from "./data-stream";
import { StreamPoster } from "./stream-poster";

export async function Hero() {
  const [current, ...others] = site.facts;
  const facts = [current, { label: "Experience", value: `${await getYearsSince(site.careerStart)}+ years` }, ...others];

  return (
    <section aria-labelledby="hero-heading" className="relative flex min-h-[calc(100svh-4rem-1px)] flex-col overflow-hidden border-b border-line">
      <div aria-hidden="true" className="hero-glow absolute -inset-x-[5%] inset-y-0" />
      <div className="shell relative grid items-center gap-x-12 pt-[clamp(1.25rem,4.5svh,4rem)] md:grid-cols-[minmax(0,1fr)_clamp(11rem,34svh,20rem)]">
        <div>
          <div className="flex items-center gap-4">
            <MediaSlot media={portrait} compact sizes="6rem" className="aspect-square w-24 shrink-0 md:hidden" />
            <div>
              <h1 id="hero-heading" className="type-hero">{site.name}</h1>
              <p className="mt-1 text-[clamp(1.25rem,min(0.9rem+1.5vw,4.4svh),2.1rem)] leading-tight text-ready md:mt-2">{site.role}</p>
            </div>
          </div>
          <p className="mt-[clamp(0.9rem,2.8svh,1.75rem)] max-w-[54ch] text-base sm:text-lg lg:text-xl lg:leading-relaxed">{site.intro}</p>
          <dl className="mt-[clamp(0.9rem,2.8svh,1.75rem)] flex flex-wrap gap-x-10 gap-y-3">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-[clamp(1rem,2.6svh,1.75rem)] flex flex-wrap gap-2.5 sm:gap-3">
            <ButtonLink href="/work">Explore my work <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
            <ButtonLink href={site.resume} variant="secondary" className="max-sm:px-3.5">View resume <FileText aria-hidden="true" className="size-4" /></ButtonLink>
            <ButtonLink href="/#contact" variant="secondary" className="max-sm:px-3.5">Contact me <Mail aria-hidden="true" className="size-4" /></ButtonLink>
          </div>
        </div>
        <MediaSlot media={portrait} preload sizes="20rem" className="hidden aspect-square shadow-panel md:block" />
      </div>

      <figure className="relative mt-3 flex flex-1 flex-col">
        {/* Takes whatever height is left, so the captions stay on screen. */}
        <div className="relative min-h-26 flex-1">
          <DataStream poster={<StreamPoster />} />
        </div>
        <figcaption className="shell grid grid-cols-3 gap-4 pt-1 pb-[clamp(0.75rem,2svh,1.5rem)] text-sm text-muted">
          <span><span className="block font-semibold text-raw">Raw</span> XML, JSON, any shape</span>
          <span className="text-center"><span className="block font-semibold text-flow">Transform</span> Spark, SQL and checks</span>
          <span className="text-right"><span className="block font-semibold text-ready">Ready</span> Clean tables, in columns</span>
        </figcaption>
      </figure>
    </section>
  );
}
