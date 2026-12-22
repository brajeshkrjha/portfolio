import { ArrowUpRight } from "lucide-react";
import { MediaSlot } from "@/components/ui/media-slot";
import { Section } from "@/components/ui/section";
import { Todo } from "@/components/ui/todo";
import { certification, courses, milestones } from "@/content/achievements";

export function Achievements() {
  return (
    <Section id="certifications" heading="Certifications and milestones">
      <div className="grid gap-x-14 gap-y-14 lg:grid-cols-2">
        <div className="reveal">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <MediaSlot media={certification.image} compact sizes="(min-width: 640px) 17rem, 100vw" className="aspect-[4/3] w-full shrink-0 sm:w-64" />
            <div>
              <h3 className="type-card">{certification.name}</h3>
              <p className="mt-2 text-muted">{certification.issuer}<br />Issued {certification.issued}. Valid until {certification.expires}.</p>
              {certification.verifyUrl ? (
                <a href={certification.verifyUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1 font-medium text-ready">View certificate <ArrowUpRight aria-hidden="true" className="size-4" /></a>
              ) : (
                <Todo className="mt-3">a link to the certificate.</Todo>
              )}
            </div>
          </div>
        </div>
        <ul className="reveal divide-y divide-line border-y border-line">
          {milestones.map((m) => (
            <li key={m.title} className="py-4"><h3 className="text-lg font-semibold">{m.title}</h3><p className="text-muted">{m.detail}</p></li>
          ))}
        </ul>
      </div>
      <div className="reveal mt-14">
        <h3 className="type-card">Udemy courses completed</h3>
        <p className="mt-1 text-muted">Select a certificate to see it full size.</p>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5">
          {courses.map((course) => (
            <li key={course.name}>
              <a href={course.image.src ?? undefined} target="_blank" rel="noreferrer" className="group block">
                <MediaSlot media={course.image} compact sizes="(min-width: 1024px) 14rem, 45vw" className="aspect-[4/3] transition-colors group-hover:border-ready" />
                <span className="mt-3 block font-medium leading-snug group-hover:text-ready">{course.name}</span>
              </a>
              <p className="mt-1 text-sm text-muted">{course.completed}, {course.hours}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
