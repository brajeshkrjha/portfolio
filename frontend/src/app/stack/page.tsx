import type { Metadata } from "next";
import { Stack } from "@/components/sections/stack";

export const metadata: Metadata = {
  title: "Stack",
  description: "The languages, cloud services and data tools Brajesh Kumar Jha works with, and what each one is used for.",
};

export default function StackPage() {
  return <Stack />;
}
