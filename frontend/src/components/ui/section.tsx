type SectionProps = {
  id: string;
  heading: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
  /** Opens a page of its own: the heading becomes the page's h1. */
  opensPage?: boolean;
};

export function Section({ id, heading, intro, children, className = "", opensPage = false }: SectionProps) {
  const Heading = opensPage ? "h1" : "h2";
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`${opensPage ? "pt-12 pb-20 md:pt-20 md:pb-28" : "py-20 md:py-28"} ${className}`}>
      <div className="shell">
        <div className={`mb-10 max-w-3xl md:mb-14 ${opensPage ? "" : "reveal"}`}>
          <Heading id={`${id}-heading`} className={opensPage ? "type-hero" : "type-section"}>{heading}</Heading>
          {intro && <p className="mt-4 max-w-[62ch] text-lg text-muted">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
