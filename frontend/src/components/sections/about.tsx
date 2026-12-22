import { Section } from "@/components/ui/section";
import { about } from "@/content/about";
import { RecordTransform } from "./record-transform";

export function About() {
  return (
    <Section id="about" heading={about.heading} className="border-y border-line bg-surface/50">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,33rem)]">
        <div className="reveal">
          <div className="max-w-[60ch] space-y-5 text-lg">
            {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
          </div>
        </div>
        <div className="reveal self-start lg:sticky lg:top-24">
          <RecordTransform />
          <p className="mt-3 text-muted">The same record, two ways. At ValueMomentum, my pipelines did this to large volumes of insurance documents.</p>
        </div>
      </div>
    </Section>
  );
}
