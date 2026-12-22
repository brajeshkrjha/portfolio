import type { Diagram } from "./types";

export type Pattern = {
  id: string;
  name: string;
  /** "practice" = used at work. "concept" = understood, not claimed as experience. */
  basis: "practice" | "concept";
  when: string;
  diagram: Diagram;
};

/** Replace any diagram with your own: positions are percentages of the canvas. */
export const patterns: Pattern[] = [
  {
    id: "event-lake",
    name: "Event-driven lake",
    basis: "practice",
    when: "Files arrive at unpredictable times and should be usable soon after.",
    diagram: {
      title: "Event-driven data lake",
      nodes: [
        { id: "ingest", label: "Ingestion", tech: "File transfer", x: 9, y: 28, state: "raw", role: "Brings files in from source systems.", watch: "Partial and duplicate files. Make every load safe to repeat." },
        { id: "land", label: "Landing zone", tech: "Object storage", x: 29, y: 28, state: "raw", role: "Keeps an untouched copy of the input.", watch: "Never edit files here. It is the only way back." },
        { id: "trigger", label: "Orchestration", tech: "Events and workflow", x: 29, y: 76, state: "flow", role: "An arrival starts the workflow, which runs and retries each step.", watch: "Events can arrive twice or out of order." },
        { id: "process", label: "Transformation", tech: "Spark", x: 51, y: 28, state: "flow", role: "Parses, flattens, types and partitions the data.", watch: "Too many small files will slow every query that follows." },
        { id: "quality", label: "Quality gate", tech: "Checks and metrics", x: 51, y: 76, state: "flow", role: "Tests counts, nulls and ranges before anything is published.", watch: "Decide up front which failures stop the run and which only warn." },
        { id: "table", label: "Lake tables", tech: "Open table format", x: 73, y: 28, state: "ready", role: "Columnar files with transactions and history.", watch: "Tables need upkeep: compaction and old snapshots." },
        { id: "serve", label: "Analytics", tech: "SQL engine", x: 91, y: 28, state: "ready", role: "Analysts query the lake directly.", watch: "Partitioning should match how people filter." },
      ],
      edges: [
        { from: "ingest", to: "land" }, { from: "land", to: "process" }, { from: "process", to: "table" }, { from: "table", to: "serve" },
        { from: "land", to: "trigger", kind: "control" }, { from: "trigger", to: "process", kind: "control" }, { from: "process", to: "quality", kind: "control" }, { from: "quality", to: "table", kind: "control" },
      ],
    },
  },
  {
    id: "warehouse",
    name: "Batch warehouse",
    basis: "practice",
    when: "Reporting needs one consistent model, refreshed on a schedule.",
    diagram: {
      title: "Batch load into a data warehouse",
      nodes: [
        { id: "ops", label: "Operational systems", tech: "Many formats", x: 10, y: 50, state: "raw", role: "The systems the business runs on.", watch: "Definitions differ between systems, even for the same word." },
        { id: "extract", label: "Batch extract", tech: "Scheduled jobs", x: 30, y: 50, state: "raw", role: "Pulls full or incremental data on a schedule.", watch: "Late-arriving records. Overlap the window or track changes." },
        { id: "conform", label: "Conform", tech: "Shared model", x: 50, y: 26, state: "flow", role: "Maps every source to one set of definitions.", watch: "Most of the real design work happens in this step." },
        { id: "reconcile", label: "Reconcile", tech: "Source to target", x: 50, y: 76, state: "flow", role: "Compares source and target so nothing goes missing.", watch: "Matching row counts can still hide wrong values." },
        { id: "model", label: "Facts and dimensions", tech: "Data warehouse", x: 71, y: 50, state: "ready", role: "Star schemas built for the questions people ask.", watch: "Agree on the grain before writing any SQL." },
        { id: "report", label: "Reporting", tech: "Data marts", x: 91, y: 50, state: "ready", role: "Subject-area tables behind reports and dashboards.", watch: "Track freshness, so nobody reads stale numbers." },
      ],
      edges: [
        { from: "ops", to: "extract" }, { from: "extract", to: "conform" }, { from: "conform", to: "model" }, { from: "model", to: "report" },
        { from: "extract", to: "reconcile", kind: "control" }, { from: "reconcile", to: "model", kind: "control" },
      ],
    },
  },
  {
    id: "stream",
    name: "Stream processing",
    basis: "concept",
    when: "The value of an answer drops within seconds or minutes.",
    diagram: {
      title: "Stream processing",
      nodes: [
        { id: "producers", label: "Producers", tech: "Apps and devices", x: 9, y: 50, state: "raw", role: "Publish events as they happen.", watch: "Agree on an event schema before the second producer joins." },
        { id: "log", label: "Event log", tech: "Durable stream", x: 29, y: 50, state: "raw", role: "Stores events in order so consumers can replay them.", watch: "The partition key decides both ordering and hot spots." },
        { id: "processor", label: "Stream processor", tech: "Windows and state", x: 51, y: 28, state: "flow", role: "Joins and aggregates events over time windows.", watch: "Late events. Watermarks decide how long to wait." },
        { id: "dead", label: "Dead-letter queue", tech: "Failed events", x: 51, y: 76, state: "flow", role: "Sets aside events that can't be processed.", watch: "Alert on its size, and make replay a routine task." },
        { id: "sink", label: "Lake tables", tech: "History", x: 74, y: 28, state: "ready", role: "Keeps the full history for batch analysis.", watch: "Retried writes must not create duplicates." },
        { id: "alerts", label: "Live view", tech: "Alerts and dashboards", x: 74, y: 76, state: "ready", role: "Acts on results while they still matter.", watch: "Measure lag from event to screen, end to end." },
      ],
      edges: [
        { from: "producers", to: "log" }, { from: "log", to: "processor" }, { from: "processor", to: "sink" }, { from: "processor", to: "alerts" },
        { from: "log", to: "dead", kind: "control" },
      ],
    },
  },
];
