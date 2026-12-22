import { PencilLine } from "lucide-react";
import { site } from "@/content/site";

/** An editable gap in the content. Hidden everywhere by site.showPlaceholders. */
export function Todo({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  if (!site.showPlaceholders) return null;
  return (
    <p className={`flex items-start gap-2 rounded-block border border-dashed border-muted/60 px-3 py-2 text-sm text-muted ${className}`}>
      <PencilLine aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span><span className="font-semibold text-ink">To add:</span> {children}</span>
    </p>
  );
}
