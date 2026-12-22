import Image from "next/image";
import type { Technology } from "@/content/types";

/** Two letters stand in until a logo file is added in skills.ts. */
export function TechMark({ tech }: { tech: Technology }) {
  if (tech.logo) return <Image src={tech.logo} alt="" width={28} height={28} className="size-7 object-contain" />;
  const letters = tech.name.replace(/^(AWS|Amazon|Apache) /, "").slice(0, 2);
  return <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-block bg-raised text-xs font-bold">{letters}</span>;
}
