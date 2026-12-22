import { Section } from "@/components/ui/section";
import { PatternExplorer } from "./pattern-explorer";

export function Architecture() {
  return (
    <Section opensPage id="architecture" heading="Three ways to move data" intro="Each pattern trades something for something else. Solid lines carry data. Dashed lines carry control: triggers, checks and alerts.">
      <div className="reveal"><PatternExplorer /></div>
    </Section>
  );
}
