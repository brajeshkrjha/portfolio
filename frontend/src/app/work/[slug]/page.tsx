import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PipelineDiagram } from "@/components/diagram/pipeline-diagram";
import { MediaSlot } from "@/components/ui/media-slot";
import { TagList } from "@/components/ui/tag";
import { projects } from "@/content/projects";

// Every project page is prerendered, so there is nothing to stream.
export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.name, description: project.summary } : {};
}

function List({ title, items, className = "" }: { title: string; items: string[]; className?: string }) {
  return (
    <section className={`reveal ${className}`}>
      <h2 className="type-card">{title}</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-lg marker:text-ready">{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const media = [...(project.architectureImage ? [project.architectureImage] : []), ...(project.screenshots ?? [])].filter((m) => m.src);

  return (
    <article className="shell py-10 md:py-14">
      <Link href="/work" className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink"><ArrowLeft aria-hidden="true" className="size-4" /> All work</Link>
      <header className="mt-5 max-w-4xl">
        <h1 className="type-hero">{project.name}</h1>
        <p className="mt-4 text-muted">{project.period}</p>
        <p className="mt-4 max-w-[60ch] text-xl">{project.summary}</p>
        {(project.live || project.repo || project.docs) && (
          <p className="mt-4 flex flex-wrap gap-x-6">
            {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium text-ready">Open the app <ArrowUpRight aria-hidden="true" className="size-4" /></a>}
            {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium text-ready">GitHub repository <ArrowUpRight aria-hidden="true" className="size-4" /></a>}
            {project.docs && <a href={project.docs} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium text-ready">Documentation <ArrowUpRight aria-hidden="true" className="size-4" /></a>}
          </p>
        )}
      </header>

      <ul aria-label="Outcomes" className="mt-10 grid border-y border-line max-md:divide-y max-md:divide-line md:grid-cols-3">
        {project.outcomes.map((o) => <li key={o} className="type-card py-5 md:border-l md:border-line md:px-6 md:first:border-l-0 md:first:pl-0">{o}</li>)}
      </ul>

      <div className="mt-14 grid gap-x-14 gap-y-10 md:grid-cols-2">
        <section><h2 className="type-card">The problem</h2><p className="mt-4 text-lg">{project.problem}</p></section>
        <section><h2 className="type-card">The solution</h2><p className="mt-4 text-lg">{project.solution}</p></section>
      </div>

      <section className="mt-16">
        <h2 className="type-section">Architecture</h2>
        <p className="mt-3 mb-6 max-w-[62ch] text-lg text-muted">Select a step to see its job and what to watch for. Dashed lines carry control, not data.</p>
        <PipelineDiagram diagram={project.diagram} />
      </section>

      <div className="mt-16 grid gap-x-14 gap-y-12 md:grid-cols-2">
        <List title="My contribution" items={project.contributions} className={project.challenges ? "" : "md:col-span-2"} />
        {project.challenges && <List title="What made it hard" items={project.challenges} />}
        <section className="reveal"><h2 className="type-card mb-4">Engineering concepts</h2><TagList items={project.concepts} label="Engineering concepts" /></section>
        <section className="reveal"><h2 className="type-card mb-4">Technologies</h2><TagList items={project.technologies} label="Technologies" /></section>
      </div>

      {media.length > 0 && (
        <section aria-label="Project images" className="mt-16 grid gap-5 md:grid-cols-2">
          {media.map((m, i) => <MediaSlot key={m.path} media={m} sizes={i ? "(min-width: 768px) 36rem, 100vw" : "(min-width: 768px) 74rem, 100vw"} className={i ? "aspect-[16/10]" : "aspect-[16/8] md:col-span-2"} />)}
        </section>
      )}

      <Link href={`/work/${next.slug}`} prefetch className="group mt-20 flex items-center justify-between gap-6 border-t border-line pt-8">
        <span><span className="block text-muted">Next project</span><span className="type-section block">{next.name}</span></span>
        <ArrowRight aria-hidden="true" className="size-8 shrink-0 text-ready transition-transform group-hover:translate-x-2" />
      </Link>
    </article>
  );
}
