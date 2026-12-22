import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectArticle } from "@/components/sections/project-article";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { jobProjects } from "@/content/projects";

/** The home page version of the work page: one project in full, the rest as links. */
export function FeaturedWork() {
  const [featured, ...others] = jobProjects;

  return (
    <Section id="work" heading="Featured work" intro="Select any step in the diagram to see what it does.">
      <ProjectArticle project={featured} level="h3" large />
      <ul aria-label="More projects" className="reveal mt-14 divide-y divide-line border-y border-line">
        {others.map((project) => (
          <li key={project.slug}>
            <Link href={`/work/${project.slug}`} className="group grid items-center gap-x-8 gap-y-1 py-5 md:grid-cols-[18rem_1fr_auto]">
              <span><span className="block text-lg font-semibold">{project.name}</span><span className="text-sm text-muted">{project.period}</span></span>
              <span className="text-muted">{project.summary}</span>
              <ArrowRight aria-hidden="true" className="size-5 text-ready transition-transform group-hover:translate-x-1 max-md:hidden" />
            </Link>
          </li>
        ))}
      </ul>
      <ButtonLink href="/work" variant="secondary" className="mt-8">See all work <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
    </Section>
  );
}
