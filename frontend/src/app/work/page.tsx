import type { Metadata } from "next";
import { Work } from "@/components/sections/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Data pipelines, platforms and tools by Brajesh Kumar Jha, each with an interactive diagram and a case study.",
};

export default function WorkPage() {
  return <Work />;
}
