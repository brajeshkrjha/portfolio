import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-4 py-8 text-muted">
        <p>{site.name}, {site.role}. {site.location}.</p>
        <ul className="-mx-3 flex">
          <li><a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-11 place-items-center hover:text-ink"><GitHubIcon /></a></li>
          <li><a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center hover:text-ink"><LinkedInIcon /></a></li>
        </ul>
      </div>
    </footer>
  );
}
