import { FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";

const links = [
  { label: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "LinkedIn", href: site.linkedin, icon: LinkedInIcon },
  { label: "GitHub", href: site.github, icon: GitHubIcon },
  { label: "View resume", href: site.resume, icon: FileText },
];

/** Without a backend, the form hands the message to the visitor's email app. */
const hasApi = Boolean(process.env.BACKEND_URL) || process.env.NODE_ENV === "development";

export function Contact() {
  return (
    <Section id="contact" className="border-t border-line bg-surface/50" heading="Got data in the wrong shape? Let's talk." intro="If you're hiring for a data team, wrestling with a pipeline, or want to compare notes on Airflow and Iceberg, write to me.">
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
        <ul className="divide-y divide-line self-start border-y border-line">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} {...(!href.startsWith("mailto:") && { target: "_blank", rel: "noreferrer" })} className="flex min-h-14 items-center gap-3 text-lg transition-colors hover:text-ready">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-muted" /> <span className="min-w-0 break-words">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <ContactForm hasApi={hasApi} />
      </div>
    </Section>
  );
}
