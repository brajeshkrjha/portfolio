import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="shell py-28">
      <h1 className="type-section">No page at this address</h1>
      <p className="mt-4 mb-7 text-lg text-muted">It may have moved, or the link has a typo.</p>
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </div>
  );
}
