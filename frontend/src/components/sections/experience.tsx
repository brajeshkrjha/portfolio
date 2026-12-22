import { MediaSlot } from "@/components/ui/media-slot";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag";
import { Todo } from "@/components/ui/todo";
import { organizations } from "@/content/experience";
import { site } from "@/content/site";

export function Experience() {
  return (
    <Section id="experience" heading="Where I've worked">
      <ol className="space-y-14">
        {organizations.map((org) => (
          <li key={org.name} className="grid gap-x-12 gap-y-6 lg:grid-cols-[17.5rem_1fr]">
            <div className="flex items-center gap-4 self-start lg:sticky lg:top-24">
              {(org.logo.src || site.showPlaceholders) && <MediaSlot media={org.logo} fit="contain" compact sizes="4rem" className="size-16 shrink-0" />}
              <h3 className="type-card">{org.name}</h3>
            </div>
            <div>
                <ol className="border-l border-line">
                  {org.roles.map((role) => (
                    <li key={role.title} className="reveal relative pb-14 pl-7 last:pb-0 md:pl-10">
                      <span aria-hidden="true" className="absolute -left-[7px] top-2 size-[13px] rounded-[3px] bg-ready" />
                      <h4 className="type-card">{role.title}</h4>
                      <p className="mt-1 text-muted">{role.period}, {role.location}</p>
                      <p className="mt-4 max-w-[62ch] text-lg">{role.summary}</p>
                      {role.highlights.length > 0 && (
                        <ul className="mt-4 max-w-[70ch] list-disc space-y-2 pl-5 marker:text-ready">
                          {role.highlights.map((h) => <li key={h}>{h}</li>)}
                        </ul>
                      )}
                      {role.todo && <Todo className="mt-4 max-w-2xl">{role.todo}</Todo>}
                      <div className="mt-5"><TagList items={role.technologies} label="Technologies" /></div>
                    </li>
                  ))}
                </ol>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
