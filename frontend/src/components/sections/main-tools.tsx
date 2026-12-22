import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { TechMark } from "@/components/ui/tech-mark";
import { technologies } from "@/content/skills";

/** The home page version of the stack page: only the tools marked `core`. */
export function MainTools() {
  return (
    <Section id="tools" heading="What I build with">
      <ul className="reveal grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {technologies.filter((t) => t.core).map((tech) => (
          <li key={tech.id} className="flex gap-3.5 border-t border-line py-5">
            <TechMark tech={tech} />
            <div>
              <h3 className="text-lg font-semibold leading-7">{tech.name}</h3>
              <p className="mt-1 text-muted">{tech.use}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href="/stack" variant="secondary">See the full stack <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
        <ButtonLink href="/architecture" variant="secondary">See how the pieces fit <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
      </div>
    </Section>
  );
}
