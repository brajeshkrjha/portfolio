/** The current platform, shown above the AWS diagram. */
export const currentCloud = {
  title: "Now: Google Cloud",
  detail: "At Advance Auto Parts I work on a medallion lakehouse, and on moving pipelines, data, reports and governance onto Google Cloud.",
  services: [
    { area: "Warehousing", name: "BigQuery" },
    { area: "Orchestration", name: "Apache Airflow" },
    { area: "Reporting", name: "Looker" },
    { area: "Governance", name: "Knowledge Catalog" },
    { area: "Scripting", name: "Cloud Shell, Python" },
  ],
};

/** Laid out in the Cloud section as an AWS account diagram. */
export const cloudAreas = {
  security: { title: "Security and access", services: ["IAM", "KMS", "Lake Formation", "CloudTrail"], detail: "Who can reach the data, how it is encrypted, and a record of API activity." },
  path: [
    { title: "Storage", state: "raw" as const, services: ["Amazon S3", "DataSync"], detail: "Source files move in and stay in their original form." },
    { title: "Compute", state: "flow" as const, services: ["Lambda"], detail: "Small functions for event handling and data checks." },
    { title: "Processing", state: "flow" as const, services: ["AWS Glue", "PySpark"], detail: "Distributed jobs that flatten XML into Parquet." },
    { title: "Warehousing", state: "ready" as const, services: ["Athena", "Redshift"], detail: "SQL on the lake, and modeled marts for reporting." },
  ],
  orchestration: { title: "Orchestration and messaging", services: ["Step Functions", "EventBridge", "SQS", "SNS"], detail: "Events start each run, queues absorb bursts, and workflows keep the order." },
  foundation: [
    { title: "Infrastructure as code", services: ["Terraform", "CloudFormation"], detail: "The pipeline can be rebuilt from a repository." },
    { title: "Scale and performance", services: ["Parquet", "Apache Iceberg"], detail: "Columnar storage and managed tables keep queries lean as data grows." },
    { title: "Monitoring", services: ["CloudWatch"], detail: "Logs, metrics and data quality signals for each run." },
  ],
};
