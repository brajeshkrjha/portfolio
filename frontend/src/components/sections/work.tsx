import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectArticle } from "@/components/sections/project-article";
import { GitHubIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { Todo } from "@/components/ui/todo";
import { jobProjects, personalProjects, sideProjects } from "@/content/projects";

/** Personal projects come first and link to their case study. */
const webProjects = [...personalProjects.map((p) => ({ ...p, repo: p.repo ?? undefined, todo: undefined })), ...sideProjects.map((p) => ({ ...p, slug: undefined }))];

export function Work() {
  return (
    <Section opensPage id="work" heading="Pipelines I've built" intro="Select any step in a diagram to see what it does.">
      <div className="space-y-20 md:space-y-28">
        {jobProjects.map((project, i) => (
          <ProjectArticle key={project.slug} project={project} level="h2" large={i === 0} />
        ))}
      </div>

      <div className="reveal mt-24">
        <h2 className="type-section">{webProjects.length > 1 ? "Web projects" : "Web project"}</h2>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {webProjects.map((project) => (
            <li key={project.name} className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[14rem_1fr_auto] md:items-baseline">
              <p><span className="text-lg font-semibold">{project.name}</span> <span className="block text-sm text-muted">{project.period}</span></p>
              <div>
                <p>{project.summary}</p>
                <p className="mt-1 text-sm text-muted">{project.technologies.join(", ")}</p>
                {project.todo && <Todo className="mt-3 max-w-xl">{project.todo}</Todo>}
              </div>
              <div className="flex flex-wrap gap-x-5">
                {project.slug && <Link href={`/work/${project.slug}`} prefetch aria-label={`${project.name} case study`} className="inline-flex min-h-11 items-center gap-1 font-medium text-ready">Case study <ArrowRight aria-hidden="true" className="size-4" /></Link>}
                {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium text-ready">Open {project.name} <ArrowUpRight aria-hidden="true" className="size-4" /></a>}
                {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.name} source on GitHub`} className="inline-flex min-h-11 items-center gap-2 font-medium text-muted hover:text-ink"><GitHubIcon className="size-4" /> Source</a>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
