import type { Project, SideProject } from "./types";

/** Shown in this order. The first one is featured on the home and work pages. Each entry gets its own page. */
export const projects: Project[] = [
  {
    slug: "gcp-lakehouse",
    name: "GCP Lakehouse and DataForge AI",
    employer: "Advance Auto Parts",
    period: "Advance Auto Parts, 2026",
    summary:
      "A lakehouse on Google Cloud, and the internal tool that brings datasets into it from a form instead of hand-written configuration.",
    problem:
      "Data was spread across several sources, including pipelines on AWS and tables in Snowflake. Each dataset had to be brought into one platform on Google Cloud, in a consistent way.",
    solution:
      "DataForge AI, a tool built by the Advance Auto Parts team, gives users a screen for creating the YAML files that onboard a dataset. The data lands in a lakehouse layered with the medallion architecture, and Airflow DAGs run the work on a schedule or when an event arrives.",
    contributions: [
      "Worked on DataForge AI with the team that builds it.",
      "Helped create the lakehouse on Google Cloud.",
      "Set up Airflow DAGs, both event-based and cron-based.",
      "Migrated existing pipelines from AWS to Google Cloud.",
      "Migrated data from Snowflake to BigQuery.",
    ],
    outcomes: ["Datasets onboarded from a UI", "Pipelines moved from AWS to GCP", "Snowflake data moved to BigQuery"],
    concepts: ["Lakehouse", "Medallion architecture", "Config-driven pipelines", "Event-based scheduling", "Cloud migration"],
    technologies: ["Google Cloud", "BigQuery", "Apache Airflow", "YAML", "Snowflake", "AWS"],
    diagram: {
      title: "Dataset onboarding into the lakehouse",
      nodes: [
        { id: "sources", label: "Data sources", tech: "AWS, Snowflake, more", x: 9, y: 28, state: "raw", role: "The systems that hold the data today.", watch: "Each source has its own formats and timing." },
        { id: "forge", label: "DataForge AI", tech: "Onboarding UI", x: 9, y: 76, state: "flow", role: "Users describe a new dataset on screen.", watch: "Checking input here prevents failed runs later." },
        { id: "yaml", label: "Dataset config", tech: "YAML", x: 36, y: 76, state: "flow", role: "One file that says where a dataset comes from and how to load it.", watch: "Config in files can be reviewed and versioned like code." },
        { id: "bronze", label: "Bronze", tech: "As it arrived", x: 36, y: 28, state: "raw", role: "Holds source data in its original form.", watch: "Keeping the original means a bad transform can be rerun." },
        { id: "airflow", label: "Airflow DAGs", tech: "Event and cron", x: 63, y: 76, state: "flow", role: "Runs each load when an event arrives or on a schedule.", watch: "A rerun should never load the same data twice." },
        { id: "silver", label: "Silver", tech: "Cleaned", x: 63, y: 28, state: "flow", role: "Cleaned and consistent versions of each dataset.", watch: "Schema changes at the source show up here first." },
        { id: "gold", label: "Gold", tech: "Ready to query", x: 91, y: 28, state: "ready", role: "Tables shaped for analysis and reporting.", watch: "Migrated tables are compared with the originals." },
      ],
      edges: [
        { from: "sources", to: "bronze" },
        { from: "bronze", to: "silver" },
        { from: "silver", to: "gold" },
        { from: "forge", to: "yaml", kind: "control" },
        { from: "yaml", to: "airflow", kind: "control" },
        { from: "airflow", to: "bronze", kind: "control" },
        { from: "airflow", to: "silver", kind: "control" },
      ],
    },
    repo: null,
    docs: null,
  },
  {
    slug: "power-bi-to-looker",
    name: "Power BI to Looker Converter",
    employer: "Advance Auto Parts",
    period: "Advance Auto Parts, 2026",
    summary:
      "A Python framework and web app that turn Power BI project files into LookML, so reports can move to Looker without being rebuilt by hand.",
    problem:
      "Advance Auto Parts is moving its Power BI reports to Looker on Google Cloud. The two tools describe a report in different ways: Power BI keeps it in PBIP project files, and Looker needs LookML.",
    solution:
      "A Python framework reads the PBIP format and converts it into compatible LookML. Around it sits a complete workflow: the data engineering behind the reports, and a web app that puts the conversion in front of users.",
    contributions: [
      "Built the Python framework that converts PBIP files into LookML.",
      "Created the end-to-end workflow around it, including the data engineering.",
      "Built the web app, covering the full stack.",
      "Worked on migrating the Power BI reports to Looker.",
    ],
    outcomes: ["PBIP in, LookML out", "Built full stack, from data to web app", "Reports moving to Looker"],
    concepts: ["Code generation", "Format conversion", "Semantic modeling", "BI migration", "Full-stack development"],
    technologies: ["Python", "Power BI", "PBIP", "Looker", "LookML", "Google Cloud"],
    diagram: {
      title: "Power BI to Looker conversion",
      nodes: [
        { id: "pbip", label: "Power BI project", tech: "PBIP files", x: 9, y: 28, state: "raw", role: "The report and its data model, saved as text files.", watch: "Reports are built in different styles, so inputs vary." },
        { id: "read", label: "Read", tech: "Python", x: 30, y: 28, state: "flow", role: "Reads the PBIP files and works out what the report contains.", watch: "Anything missed here is missing from the result." },
        { id: "convert", label: "Convert", tech: "Python framework", x: 51, y: 28, state: "flow", role: "Maps Power BI definitions to their LookML equivalents.", watch: "Some Power BI features have no direct match in Looker." },
        { id: "app", label: "Web app", tech: "Full stack", x: 51, y: 76, state: "flow", role: "Lets people run the conversion without touching the code.", watch: "Errors need to make sense to someone who didn't write the framework." },
        { id: "lookml", label: "LookML", tech: "Generated code", x: 72, y: 28, state: "ready", role: "The converted model, in the language Looker reads.", watch: "Generated code still has to be readable and reviewable." },
        { id: "data", label: "Data pipelines", tech: "Google Cloud", x: 72, y: 76, state: "flow", role: "The data engineering that supplies the reports.", watch: "Numbers should match the original report." },
        { id: "looker", label: "Looker", tech: "Reports", x: 91, y: 28, state: "ready", role: "Where the migrated reports live.", watch: "Users compare every figure with the old report." },
      ],
      edges: [
        { from: "pbip", to: "read" },
        { from: "read", to: "convert" },
        { from: "convert", to: "lookml" },
        { from: "lookml", to: "looker" },
        { from: "data", to: "looker" },
        { from: "app", to: "convert", kind: "control" },
      ],
    },
    repo: null,
    docs: null,
  },
  {
    slug: "knowledge-catalog-migration",
    name: "Collibra to Knowledge Catalog",
    employer: "Advance Auto Parts",
    period: "Advance Auto Parts, 2026",
    summary:
      "Moving the company's data governance project from Collibra to Knowledge Catalog on Google Cloud, with Python frameworks doing the heavy lifting.",
    problem:
      "The data governance project lived in Collibra, while the data platform was moving to Google Cloud. Governance content had to move too, and there was too much of it to do by hand.",
    solution:
      "Several Python frameworks, run from Cloud Shell, carry out the bulk of the migration into Knowledge Catalog.",
    contributions: [
      "Migrated the data governance project from Collibra to Knowledge Catalog.",
      "Created several Python frameworks to automate the bulk of the work.",
      "Ran the migration from Cloud Shell.",
    ],
    outcomes: ["Governance moved onto Google Cloud", "Bulk work automated in Python", "Run from Cloud Shell"],
    concepts: ["Data governance", "Metadata management", "Platform migration", "Automation"],
    technologies: ["Python", "Collibra", "Knowledge Catalog", "Cloud Shell", "Google Cloud"],
    diagram: {
      title: "Collibra to Knowledge Catalog migration",
      nodes: [
        { id: "collibra", label: "Collibra", tech: "Governance content", x: 9, y: 28, state: "raw", role: "Where the governance project lived.", watch: "Links between items matter as much as the items." },
        { id: "extract", label: "Extract", tech: "Python", x: 36, y: 28, state: "flow", role: "Pulls the governance content out of Collibra.", watch: "Counting what comes out makes the final check possible." },
        { id: "shell", label: "Cloud Shell", tech: "Runs the frameworks", x: 50, y: 76, state: "flow", role: "Runs the Python frameworks inside Google Cloud.", watch: "Sessions can end, so long jobs should be able to resume." },
        { id: "map", label: "Map and load", tech: "Python", x: 63, y: 28, state: "flow", role: "Reshapes the content to fit the new catalog and loads it.", watch: "The two tools organize governance differently." },
        { id: "catalog", label: "Knowledge Catalog", tech: "Google Cloud", x: 91, y: 28, state: "ready", role: "The new home for governance, next to the data it describes.", watch: "The result is checked against the original." },
      ],
      edges: [
        { from: "collibra", to: "extract" },
        { from: "extract", to: "map" },
        { from: "map", to: "catalog" },
        { from: "shell", to: "extract", kind: "control" },
        { from: "shell", to: "map", kind: "control" },
      ],
    },
    repo: null,
    docs: null,
  },
  {
    slug: "snowflake-data-quality",
    name: "Snowflake Data Quality",
    employer: "Advance Auto Parts",
    period: "Advance Auto Parts, 2026",
    summary:
      "Data quality rules that run inside Snowflake as Data Metric Functions, with Power BI dashboards for the business team.",
    problem:
      "Business teams need to know whether they can trust a table before they use it. That calls for checks that run where the data lives, and results people can read.",
    solution:
      "Data quality rules are implemented as Data Metric Functions, Snowflake's built-in way to measure data. Power BI dashboards present the picture to the business.",
    contributions: [
      "Implemented data quality rules in Snowflake with Data Metric Functions.",
      "Created the dashboards in Power BI.",
      "Demonstrated the work to the business team.",
    ],
    outcomes: ["Quality rules inside Snowflake", "Dashboards in Power BI", "Demonstrated to the business team"],
    concepts: ["Data quality", "Data observability", "Dashboard design", "Stakeholder demos"],
    technologies: ["Snowflake", "Data Metric Functions", "SQL", "Power BI"],
    diagram: {
      title: "Data quality checks in Snowflake",
      nodes: [
        { id: "tables", label: "Snowflake tables", tech: "Business data", x: 9, y: 28, state: "raw", role: "The tables people rely on.", watch: "Not every table needs the same checks." },
        { id: "rules", label: "Quality rules", tech: "What good looks like", x: 36, y: 76, state: "flow", role: "Defines what each table should satisfy.", watch: "Good rules come from the people who use the data." },
        { id: "dmf", label: "Measure", tech: "Data Metric Functions", x: 36, y: 28, state: "flow", role: "Runs the rules inside Snowflake, next to the data.", watch: "Frequent checks on big tables cost compute." },
        { id: "results", label: "Results", tech: "Snowflake", x: 63, y: 28, state: "flow", role: "The measurements from each run.", watch: "History shows whether quality is improving or slipping." },
        { id: "dashboard", label: "Dashboards", tech: "Power BI", x: 91, y: 28, state: "ready", role: "Shows the business team the state of the data.", watch: "A clear status is more useful than a wall of numbers." },
      ],
      edges: [
        { from: "tables", to: "dmf" },
        { from: "dmf", to: "results" },
        { from: "results", to: "dashboard" },
        { from: "rules", to: "dmf", kind: "control" },
      ],
    },
    repo: null,
    docs: null,
  },
  {
    slug: "commercial-prefill-data-lake",
    name: "Commercial Prefill Data Lake",
    employer: "ValueMomentum",
    period: "Jan 2025 to Jun 2026",
    summary:
      "An event-driven data lake on AWS that turns commercial insurance prefill data into tables business users can query themselves.",
    problem:
      "Commercial prefill data arrives in large volumes, as complex XML with varying schemas. It is hard to analyze in that shape, and quality has to hold across different sources.",
    solution:
      "A data lake on S3, layered with the medallion architecture. Glue jobs written in PySpark convert the XML to Parquet, Iceberg manages the tables, and Athena gives business users a place to query them. Events drive each run, and Terraform deploys everything.",
    contributions: [
      "Designed and implemented the lake architecture for storing and processing prefill data.",
      "Developed the ETL pipelines in AWS Glue and PySpark.",
      "Implemented data quality checks and monitoring with CloudWatch and Lambda.",
      "Created the Athena query layer for business users.",
      "Automated the infrastructure deployment with Terraform.",
    ],
    challenges: [
      "Large volumes with varying schemas and formats",
      "Consistent quality across different sources",
      "Query performance for business users",
      "Security and access controls",
    ],
    outcomes: [
      "40% less data processing time",
      "25% lower infrastructure cost",
      "Self-service analytics for business users",
    ],
    concepts: ["Medallion architecture", "Event-driven design", "Schema evolution", "Columnar storage", "ACID tables", "Infrastructure as code", "Data quality"],
    technologies: ["AWS Glue", "PySpark", "Amazon S3", "Apache Iceberg", "Athena", "Snowflake", "Lambda", "Step Functions", "EventBridge", "CloudWatch", "Terraform"],
    diagram: {
      title: "Commercial Prefill Data Lake pipeline",
      nodes: [
        { id: "source", label: "Prefill XML", tech: "DataSync", x: 9, y: 28, state: "raw", role: "Source files are moved into AWS.", watch: "Files come from different sources, so schemas vary." },
        { id: "raw", label: "Raw zone", tech: "Amazon S3", x: 27, y: 28, state: "raw", role: "Holds the XML exactly as it arrived.", watch: "Keeping the original means a bad transform can be rerun." },
        { id: "event", label: "Event trigger", tech: "EventBridge, SQS", x: 27, y: 76, state: "flow", role: "Notices new data and queues the work.", watch: "The queue absorbs bursts, so arrivals don't overload the jobs." },
        { id: "orchestrate", label: "Orchestration", tech: "Step Functions", x: 50, y: 76, state: "flow", role: "Runs each step in order and tracks its state.", watch: "Failures need a clear retry path and an alert." },
        { id: "transform", label: "Transform", tech: "Glue, PySpark", x: 50, y: 28, state: "flow", role: "Flattens the nested XML and writes it as Parquet.", watch: "This is where varying schemas have to be reconciled." },
        { id: "monitor", label: "Checks and alerts", tech: "Lambda, CloudWatch", x: 73, y: 76, state: "flow", role: "Validates output and reports on every run.", watch: "Catching a bad batch here keeps it away from users." },
        { id: "tables", label: "Lake tables", tech: "Iceberg on S3", x: 73, y: 28, state: "ready", role: "Parquet files managed as tables, with time travel and ACID transactions.", watch: "Schemas can evolve without rewriting history." },
        { id: "query", label: "Query layer", tech: "Athena", x: 91, y: 28, state: "ready", role: "Business users query the data with SQL.", watch: "Columnar files let a query read only the columns it needs." },
      ],
      edges: [
        { from: "source", to: "raw" },
        { from: "raw", to: "transform" },
        { from: "transform", to: "tables" },
        { from: "tables", to: "query" },
        { from: "raw", to: "event", kind: "control" },
        { from: "event", to: "orchestrate", kind: "control" },
        { from: "orchestrate", to: "transform", kind: "control" },
        { from: "orchestrate", to: "monitor", kind: "control" },
        { from: "monitor", to: "tables", kind: "control" },
      ],
    },
    repo: null,
    docs: null,
  },
  {
    slug: "erie-data-hub",
    name: "Erie Data Hub",
    employer: "ValueMomentum",
    period: "Dec 2023 to Dec 2024",
    summary:
      "A MarkLogic data hub for Erie Insurance that harmonizes policy data from several systems and feeds data marts in Amazon Redshift.",
    problem:
      "Policy data sat in separate legacy systems, each with its own format and structure. Relationships between insurance entities were complex, and reporting needed one consistent view.",
    solution:
      "MarkLogic's Data Hub Framework harmonizes segmented XML into a unified policy format and validates it. CoRB jobs convert the result to CSV, which loads through S3 into fact and dimension tables in Redshift. APIs expose the harmonized data to other applications.",
    contributions: [
      "Developed harmonization flows that standardize data from multiple source systems.",
      "Implemented data quality rules and validation.",
      "Converted XML to CSV with CoRB and created fact and dimension tables.",
      "Developed APIs that expose harmonized data to downstream services.",
      "Automated batch uploads to S3 with shell scripts and Gradle.",
    ],
    challenges: [
      "Legacy systems with different formats and structures",
      "Accuracy through each transformation",
      "Complex relationships between insurance entities",
      "Growing data volumes",
    ],
    outcomes: [
      "5+ source systems in one hub",
      "Over 95% accuracy through transformation",
      "30% faster to market for new data products",
    ],
    concepts: ["Data harmonization", "Canonical models", "Dimensional modeling", "Batch processing", "Reconciliation", "REST APIs"],
    technologies: ["MarkLogic", "Data Hub Framework", "XQuery", "JavaScript", "CoRB", "Amazon S3", "Amazon Redshift", "Gradle"],
    diagram: {
      title: "Erie Data Hub pipeline",
      nodes: [
        { id: "sources", label: "Source systems", tech: "5+ systems, XML", x: 9, y: 50, state: "raw", role: "Legacy systems supply segmented policy XML.", watch: "Every system describes a policy differently." },
        { id: "harmonize", label: "Harmonize", tech: "Data Hub Framework", x: 28, y: 50, state: "flow", role: "Maps each source into one unified policy format.", watch: "The shared model has to keep the links between entities." },
        { id: "validate", label: "Validate", tech: "Quality rules", x: 50, y: 26, state: "flow", role: "Checks the harmonized documents for integrity.", watch: "Bad records are cheaper to stop here than in a report." },
        { id: "api", label: "Data services", tech: "REST APIs", x: 72, y: 76, state: "ready", role: "Serves harmonized data to downstream applications.", watch: "Consumers rely on the contract, so changes need care." },
        { id: "export", label: "Export", tech: "CoRB to CSV, S3", x: 72, y: 26, state: "flow", role: "Batch jobs flatten documents to CSV and upload them to S3.", watch: "Shell and Gradle automation replaces manual uploads." },
        { id: "marts", label: "Data marts", tech: "Redshift", x: 91, y: 26, state: "ready", role: "Fact and dimension tables for analysis and reporting.", watch: "Results are reconciled against MarkLogic." },
      ],
      edges: [
        { from: "sources", to: "harmonize" },
        { from: "harmonize", to: "validate" },
        { from: "harmonize", to: "api" },
        { from: "validate", to: "export" },
        { from: "export", to: "marts" },
      ],
    },
    repo: null,
    docs: null,
  },
  {
    slug: "dataworkbench",
    name: "DataWorkbench",
    period: "Personal project",
    summary:
      "A web app of everyday tools for data engineers: convert Power BI projects to LookML, inspect Parquet files, and compare schemas, text and lists.",
    problem:
      "Small data engineering jobs keep coming back: checking what is inside a Parquet file, finding out whether a schema changed, or comparing two lists of IDs. Each one tends to need its own script or a separate tool.",
    solution:
      "DataWorkbench puts those jobs in one searchable web app, with 3 tools made up of 11 modules. A Next.js front end handles uploads and results, and a separate FastAPI service does the conversion, profiling and comparison.",
    contributions: [
      "Built PBIP to LookML conversion for a single project, or for a whole folder of projects as a background job with a summary report.",
      "Built an explorer that shows a Power BI project's tables, measures, relationships and lineage without opening Power BI.",
      "Built a Parquet analyzer covering schema, column statistics, profiling, sampling and storage.",
      "Built file conversion to Parquet from CSV, JSON, Excel, TSV, XML, Avro and ORC, with a choice of compression.",
      "Built comparison tools for Parquet schemas, LookML packages, text and lists.",
    ],
    outcomes: ["Live and open to try", "11 modules in one app", "7 file formats into Parquet"],
    concepts: ["Schema drift detection", "Data profiling", "Code generation", "Background jobs", "REST API design", "Full-stack development"],
    technologies: ["Python", "FastAPI", "Next.js", "Parquet", "PBIP", "LookML"],
    diagram: {
      title: "How DataWorkbench handles a file",
      nodes: [
        { id: "files", label: "Your files", tech: "PBIP, Parquet, CSV", x: 9, y: 28, state: "raw", role: "A Power BI project, a data file, or pasted text.", watch: "Files arrive in many formats, so the source type matters." },
        { id: "web", label: "Web app", tech: "Next.js", x: 30, y: 28, state: "flow", role: "Takes the upload and shows the result.", watch: "Detected column types can be reviewed before converting." },
        { id: "api", label: "API", tech: "FastAPI", x: 51, y: 28, state: "flow", role: "Sends each request to the right tool.", watch: "Bulk conversions run in the background and report their progress." },
        { id: "looker", label: "Looker tools", tech: "PBIP to LookML", x: 72, y: 28, state: "flow", role: "Converts, explores, previews and compares Power BI and LookML projects.", watch: "Comparing two packages helps validate a migration." },
        { id: "parquet", label: "Parquet and text", tech: "Convert, profile, compare", x: 72, y: 76, state: "flow", role: "Converts files, profiles columns, and compares schemas or text.", watch: "Schema comparison points out breaking changes." },
        { id: "result", label: "Results", tech: "Files and reports", x: 91, y: 52, state: "ready", role: "A LookML package, a Parquet file, an on-screen profile or a report.", watch: "Comparisons can be exported as Markdown or CSV." },
      ],
      edges: [
        { from: "files", to: "web" },
        { from: "web", to: "api" },
        { from: "api", to: "looker" },
        { from: "api", to: "parquet" },
        { from: "looker", to: "result" },
        { from: "parquet", to: "result" },
      ],
    },
    live: "https://data-work-bench.vercel.app",
    repo: null,
    docs: null,
  },
];

/** Projects built at a job. The rest are personal and show under web projects. */
export const jobProjects = projects.filter((p) => p.employer);
export const personalProjects = projects.filter((p) => !p.employer);

/** Smaller web projects, without a page of their own. */
export const sideProjects: SideProject[] = [
  {
    name: "CITRAPORT",
    period: "2025",
    summary: "An image editor for quick cropping, captions and clean exports.",
    technologies: ["TypeScript", "Next.js", "React", "Tailwind CSS"],
    live: "https://citraport.vercel.app",
    repo: "https://github.com/brajeshkrjha/img-editing-app",
  },
];
