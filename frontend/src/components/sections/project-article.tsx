import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PipelineDiagram } from "@/components/diagram/pipeline-diagram";
import { TagList } from "@/components/ui/tag";
import type { Project } from "@/content/types";

type IntroProps = { project: Project; level: "h2" | "h3" };

function CaseStudyLink({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} prefetch className="group mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-ready">
      Read the {project.name} case study
      <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/** The large layout, for the featured project. */
function LargeIntro({ project, level: Heading }: IntroProps) {
  return (
    <div className="mb-9 grid items-end gap-x-14 gap-y-8 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <p className="font-semibold text-ready">{project.period}</p>
        <Heading id={`${project.slug}-name`} className="type-section mt-2">{project.name}</Heading>
        <p className="mt-5 max-w-[56ch] text-xl">{project.summary}</p>
        <CaseStudyLink project={project} />
      </div>
      <ul aria-label="Highlights" className="divide-y divide-line border-y border-line">
        {project.outcomes.map((o) => <li key={o} className="type-card py-4">{o}</li>)}
      </ul>
    </div>
  );
}

function CompactIntro({ project, level: Heading }: IntroProps) {
  return (
    <div className="mb-7 grid gap-x-12 gap-y-6 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <Heading id={`${project.slug}-name`} className="type-card">{project.name}</Heading>
        <p className="mt-1 text-muted">{project.period}</p>
        <p className="mt-4 max-w-[58ch] text-lg">{project.summary}</p>
        <CaseStudyLink project={project} />
      </div>
      <ul aria-label="Highlights" className="divide-y divide-line self-start border-y border-line">
        {project.outcomes.map((outcome) => <li key={outcome} className="py-3 text-lg font-medium">{outcome}</li>)}
      </ul>
    </div>
  );
}

/** A project with its live diagram. `level` keeps the heading order right on each page. */
export function ProjectArticle({ project, level, large = false }: IntroProps & { large?: boolean }) {
  const Intro = large ? LargeIntro : CompactIntro;
  return (
    <article aria-labelledby={`${project.slug}-name`} className="reveal">
      <Intro project={project} level={level} />
      <PipelineDiagram diagram={project.diagram} />
      <div className="mt-4"><TagList items={project.technologies} label="Technologies" /></div>
    </article>
  );
}
