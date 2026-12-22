import type { Metadata } from "next";
import { Architecture } from "@/components/sections/architecture";
import { Cloud } from "@/components/sections/cloud";

export const metadata: Metadata = {
  title: "Architecture",
  description: "Interactive diagrams of batch, streaming and lakehouse data pipelines, and how Brajesh Kumar Jha works in the cloud.",
};

export default function ArchitecturePage() {
  return (
    <>
      <Architecture />
      <Cloud />
    </>
  );
}
