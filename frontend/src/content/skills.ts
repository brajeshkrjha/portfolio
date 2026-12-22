import type { Technology } from "./types";

const LAKE = "commercial-prefill-data-lake";
const HUB = "erie-data-hub";
const CONVERTER = "power-bi-to-looker";
const WORKBENCH = "dataworkbench";
const LAKEHOUSE = "gcp-lakehouse";
const CATALOG = "knowledge-catalog-migration";
const QUALITY = "snowflake-data-quality";
/** Must match the organization name in experience.ts. */
const ADVANCE = "Advance Auto Parts";

export const categories = [
  "Programming languages",
  "Big data and formats",
  "ETL and ELT",
  "Orchestration",
  "Cloud platform",
  "Data warehousing",
  "Analytics and BI",
  "Data governance",
  "Databases",
  "Web apps",
  "DevOps and CI/CD",
  "Monitoring and quality",
];

/**
 * Only technologies from LinkedIn, the resume, the previous portfolio or project notes.
 * `core: true` also shows the tool on the home page.
 * To add a logo, save it in public/assets/tech and set `logo`.
 */
export const technologies: Technology[] = [
  { id: "python", name: "Python", category: "Programming languages", use: "Migration and conversion frameworks, pipelines and Glue jobs.", projects: [CONVERTER, WORKBENCH, CATALOG, LAKE], usedAt: ADVANCE, core: true },
  { id: "sql", name: "SQL", category: "Programming languages", use: "Querying and modeling in Snowflake, Athena and Redshift.", projects: [QUALITY, LAKE, HUB], usedAt: ADVANCE, core: true },
  { id: "xquery", name: "XQuery", category: "Programming languages", use: "Harmonizing policy documents inside MarkLogic.", projects: [HUB] },
  { id: "shell", name: "Shell", category: "Programming languages", use: "Batch jobs that move files to S3.", projects: [HUB], usedAt: ADVANCE },
  { id: "java", name: "Java", category: "Programming languages", use: "A working knowledge that started in school." },
  { id: "javascript", name: "JavaScript", category: "Programming languages", use: "MarkLogic modules and web projects.", projects: [HUB] },
  { id: "xslt", name: "XSLT", category: "Programming languages", use: "Transforming XML documents for the insurance data hub.", projects: [HUB] },

  { id: "pyspark", name: "PySpark", category: "Big data and formats", use: "Flattening complex XML and writing Parquet at volume.", projects: [LAKE], usedAt: ADVANCE, core: true },
  { id: "spark", name: "Apache Spark", category: "Big data and formats", use: "The engine behind the lake's transforms.", projects: [LAKE], usedAt: ADVANCE },
  { id: "iceberg", name: "Apache Iceberg", category: "Big data and formats", use: "Time travel, schema evolution and ACID transactions on the lake.", projects: [LAKE], usedAt: ADVANCE, core: true },
  { id: "parquet", name: "Parquet", category: "Big data and formats", use: "The columnar format the lake is queried in, and the focus of my file tools.", projects: [WORKBENCH, LAKE], usedAt: ADVANCE },
  { id: "xml", name: "XML and JSON", category: "Big data and formats", use: "The nested source formats I parse and flatten.", projects: [LAKE, HUB], usedAt: ADVANCE },

  { id: "glue", name: "AWS Glue", category: "ETL and ELT", use: "Runs the PySpark transforms.", projects: [LAKE], usedAt: ADVANCE },
  { id: "datasync", name: "AWS DataSync", category: "ETL and ELT", use: "Moves source files into AWS.", projects: [LAKE], usedAt: ADVANCE },
  { id: "dhf", name: "Data Hub Framework", category: "ETL and ELT", use: "Ingest, harmonize and serve flows in MarkLogic.", projects: [HUB] },
  { id: "corb", name: "MarkLogic CoRB", category: "ETL and ELT", use: "Bulk conversion of XML documents to CSV.", projects: [HUB] },
  { id: "mlcp", name: "MarkLogic MLCP", category: "ETL and ELT", use: "Bulk loading content in and out of MarkLogic.", projects: [HUB] },

  { id: "airflow", name: "Apache Airflow", category: "Orchestration", use: "Event-based and cron-based DAGs that load the lakehouse.", projects: [LAKEHOUSE], usedAt: ADVANCE, core: true },
  { id: "stepfunctions", name: "Step Functions", category: "Orchestration", use: "Coordinates each pipeline run.", projects: [LAKE], usedAt: ADVANCE },
  { id: "eventbridge", name: "EventBridge", category: "Orchestration", use: "Starts work when something happens, not on a guess.", projects: [LAKE], usedAt: ADVANCE },
  { id: "sqs", name: "Amazon SQS", category: "Orchestration", use: "Buffers events between pipeline steps.", projects: [LAKE], usedAt: ADVANCE },
  { id: "sns", name: "Amazon SNS", category: "Orchestration", use: "Sends pipeline notifications.", projects: [LAKE], usedAt: ADVANCE },

  { id: "gcp", name: "Google Cloud", category: "Cloud platform", use: "The platform behind the lakehouse I work on now.", projects: [CONVERTER, LAKEHOUSE, CATALOG], usedAt: ADVANCE, core: true },
  { id: "cloudshell", name: "Cloud Shell", category: "Cloud platform", use: "Running migration frameworks inside Google Cloud.", projects: [CATALOG], usedAt: ADVANCE },
  { id: "s3", name: "Amazon S3", category: "Cloud platform", use: "Storage for the lake and for batch hand-offs.", projects: [LAKE, HUB], usedAt: ADVANCE },
  { id: "lambda", name: "AWS Lambda", category: "Cloud platform", use: "Small event handlers and data checks.", projects: [LAKE], usedAt: ADVANCE },
  { id: "iam", name: "AWS IAM", category: "Cloud platform", use: "Access control for pipelines and data.", projects: [LAKE], usedAt: ADVANCE },
  { id: "lakeformation", name: "Lake Formation", category: "Cloud platform", use: "Governing access to lake data.", usedAt: ADVANCE },
  { id: "kms", name: "AWS KMS", category: "Cloud platform", use: "Managing encryption keys.", usedAt: ADVANCE },

  { id: "athena", name: "Amazon Athena", category: "Data warehousing", use: "The query layer business users work in.", projects: [LAKE], usedAt: ADVANCE },
  { id: "redshift", name: "Amazon Redshift", category: "Data warehousing", use: "Fact and dimension tables for data marts.", projects: [HUB], usedAt: ADVANCE },
  { id: "snowflake", name: "Snowflake", category: "Data warehousing", use: "Data quality rules with Data Metric Functions, and migrations to BigQuery.", projects: [QUALITY, LAKEHOUSE, LAKE], usedAt: ADVANCE },
  { id: "bigquery", name: "BigQuery", category: "Data warehousing", use: "The new home for data migrated from Snowflake.", projects: [LAKEHOUSE], usedAt: ADVANCE, core: true },

  { id: "looker", name: "Looker", category: "Analytics and BI", use: "Where reports land after moving from Power BI.", projects: [CONVERTER], usedAt: ADVANCE, core: true },
  { id: "lookml", name: "LookML", category: "Analytics and BI", use: "The modeling language my converter generates.", projects: [CONVERTER, WORKBENCH], usedAt: ADVANCE },
  { id: "powerbi", name: "Power BI", category: "Analytics and BI", use: "Data quality dashboards, and the source of the Looker migration.", projects: [CONVERTER, QUALITY], usedAt: ADVANCE },

  { id: "collibra", name: "Collibra", category: "Data governance", use: "The governance platform I migrated from.", projects: [CATALOG], usedAt: ADVANCE },
  { id: "knowledgecatalog", name: "Knowledge Catalog", category: "Data governance", use: "Where governance lives now, on Google Cloud.", projects: [CATALOG], usedAt: ADVANCE },
  { id: "governance", name: "Data governance", category: "Data governance", use: "Keeping data defined, owned and trusted.", projects: [CATALOG], usedAt: ADVANCE },
  { id: "mdm", name: "Master data management", category: "Data governance", use: "Keeping one agreed version of core business data.", usedAt: ADVANCE },

  { id: "marklogic", name: "MarkLogic", category: "Databases", use: "Document store behind the insurance data hub.", projects: [HUB] },
  { id: "mysql", name: "MySQL", category: "Databases", use: "Relational database experience.", usedAt: ADVANCE },
  { id: "dynamodb", name: "DynamoDB", category: "Databases", use: "Key-value database experience on AWS.", usedAt: ADVANCE },

  { id: "fastapi", name: "FastAPI", category: "Web apps", use: "The API that does the work behind DataWorkbench.", projects: [WORKBENCH] },
  { id: "nextjs", name: "Next.js", category: "Web apps", use: "Front ends for DataWorkbench and CITRAPORT.", projects: [WORKBENCH] },

  { id: "terraform", name: "Terraform", category: "DevOps and CI/CD", use: "Provisions the full pipeline from code.", projects: [LAKE], usedAt: ADVANCE, core: true },
  { id: "cloudformation", name: "CloudFormation", category: "DevOps and CI/CD", use: "AWS-native infrastructure as code.", usedAt: ADVANCE },
  { id: "gitlab", name: "GitLab CI/CD", category: "DevOps and CI/CD", use: "Build and deployment pipelines.", projects: [LAKE, HUB], usedAt: ADVANCE },
  { id: "git", name: "Git", category: "DevOps and CI/CD", use: "Version control and code review.", usedAt: ADVANCE },
  { id: "docker", name: "Docker", category: "DevOps and CI/CD", use: "Packaging and local development.", usedAt: ADVANCE },
  { id: "gradle", name: "Gradle", category: "DevOps and CI/CD", use: "Task automation for batch jobs.", projects: [HUB] },

  { id: "dmf", name: "Data Metric Functions", category: "Monitoring and quality", use: "Data quality rules that run inside Snowflake.", projects: [QUALITY], usedAt: ADVANCE },
  { id: "cloudwatch", name: "CloudWatch", category: "Monitoring and quality", use: "Pipeline logs, metrics and data quality monitoring.", projects: [LAKE], usedAt: ADVANCE },
  { id: "cloudtrail", name: "CloudTrail", category: "Monitoring and quality", use: "Records of AWS API activity.", projects: [LAKE], usedAt: ADVANCE },
];
