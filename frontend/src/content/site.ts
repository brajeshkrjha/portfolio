import type { Media } from "./types";

export const site = {
  /**
   * Set to true while editing to show missing details as dashed "To add" notes
   * and empty image slots. Keep it false on the live site.
   */
  showPlaceholders: false,

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://brajeshjha.vercel.app",
  name: "Brajesh Kumar Jha",
  role: "Data Engineer",
  employer: "Advance Auto Parts",
  location: "Hyderabad, India",
  /** Year and month. The years of experience on the home page are counted from here. */
  careerStart: "2023-08",
  description:
    "Brajesh Kumar Jha is a data engineer building data platforms on Google Cloud and AWS, now at Advance Auto Parts in Hyderabad.",

  /** Used on the image shown when the site is shared. */
  headline: "I design and build cloud data platforms.",
  intro:
    "I design and build cloud data platforms: the pipelines that bring data in, the models that give it shape, and the checks that keep it trustworthy.",
  /** The short facts under the hero introduction. Years of experience are added after the first. */
  facts: [
    { label: "Currently at", value: "Advance Auto Parts" },
    { label: "Clouds", value: "Google Cloud, AWS" },
  ],

  email: "brajeshjha2001@gmail.com",
  linkedin: "https://www.linkedin.com/in/brajeshkrjha/",
  github: "https://github.com/brajeshkrjha",

  /** To update it, replace this file in public/assets/resume and keep the name. */
  resume: "/assets/resume/Brajesh_Kumar_Jha_Resume.pdf",
};

export const portrait: Media = {
  src: "/assets/profile/portrait.png",
  alt: "Portrait of Brajesh Kumar Jha",
  path: "public/assets/profile/portrait.png",
};

/** Pages first, then sections of the home page. */
export const navigation = [
  { label: "Work", href: "/work" },
  { label: "Stack", href: "/stack" },
  { label: "Architecture", href: "/architecture" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
