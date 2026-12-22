/** Where a piece of data is in its life. Drives colour across the whole site. */
export type DataState = "raw" | "flow" | "ready";

/** An image slot. Leave `src` null until the real file is in /public/assets. */
export type Media = {
  src: string | null;
  alt: string;
  /** Where to save the file, shown inside the empty slot. */
  path: string;
};

export type DiagramNode = {
  id: string;
  label: string;
  tech?: string;
  /** Position in percent on wide screens. Narrow screens swap x and y. */
  x: number;
  y: number;
  state: DataState;
  role: string;
  watch: string;
};

export type DiagramEdge = {
  from: string;
  to: string;
  /** `control` edges (triggers, logs, alerts) are dashed and carry no data. */
  kind?: "data" | "control";
};

export type Diagram = {
  title: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};

export type Project = {
  slug: string;
  name: string;
  /** Must match the organization name in experience.ts. Leave out for personal projects, which show under web projects. */
  employer?: string;
  period: string;
  summary: string;
  problem: string;
  solution: string;
  contributions: string[];
  challenges?: string[];
  outcomes: string[];
  concepts: string[];
  technologies: string[];
  diagram: Diagram;
  /** Optional. Nothing shows on the page until there is an image. */
  screenshots?: Media[];
  /** An exported architecture image. When set, it is shown under the live diagram. */
  architectureImage?: Media;
  /** Where visitors can try it. */
  live?: string;
  repo: string | null;
  docs: string | null;
};

export type SideProject = {
  name: string;
  period: string;
  summary: string;
  technologies: string[];
  live?: string;
  repo?: string;
  todo?: string;
};

export type Role = {
  title: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  /** Shown as an editable note while `showPlaceholders` is on. */
  todo?: string;
};

export type Organization = {
  name: string;
  logo: Media;
  roles: Role[];
};

export type Technology = {
  /** Shown on the home page as well as the stack page. */
  core?: boolean;
  id: string;
  name: string;
  category: string;
  use: string;
  /** Slugs from projects.ts. */
  projects?: string[];
  /** An employer where the tool is used. Its filter on the stack page highlights these. */
  usedAt?: string;
  /** e.g. "/assets/tech/python.svg" */
  logo?: string;
};
