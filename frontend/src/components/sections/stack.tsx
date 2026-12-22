import { Section } from "@/components/ui/section";
import { StackExplorer } from "./stack-explorer";

export function Stack() {
  return (
    <Section opensPage id="stack" heading="What I build with" intro="Select a tool to see what I use it for, or pick a job or project to see its stack.">
      <StackExplorer />
    </Section>
  );
}
