import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-ready text-on-accent hover:brightness-110",
  secondary: "border border-line bg-surface text-ink hover:border-ready",
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md px-5 py-2.5 font-medium transition duration-200 active:translate-y-px disabled:opacity-60";

type Variant = { variant?: keyof typeof variants };

export function ButtonLink({ variant = "primary", className = "", href, ...props }: Variant & ComponentProps<"a"> & { href: string }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (href.startsWith("/") && !href.startsWith("/assets/")) return <Link href={href} className={classes} {...props} />;
  // Other sites and files, such as the resume, open in a new tab.
  return <a href={href} className={classes} target="_blank" rel="noreferrer" {...props} />;
}

export function Button({ variant = "primary", className = "", ...props }: Variant & ComponentProps<"button">) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
