import type { Organization } from "./types";

/** Newest first. Add an organization or role here and the timeline follows. */
export const organizations: Organization[] = [
  {
    name: "Advance Auto Parts",
    logo: {
      src: null,
      alt: "Advance Auto Parts logo",
      path: "public/assets/companies/advance-auto-parts.svg",
    },
    roles: [
      {
        title: "Data Engineer",
        period: "Jun 2026 to present",
        location: "India Innovation Center, Hyderabad",
        summary:
          "Building a lakehouse on Google Cloud, and moving pipelines, data, reporting and governance onto it from AWS, Snowflake and Power BI.",
        highlights: [
          "Helped build a medallion lakehouse on Google Cloud, with datasets onboarded through YAML files created in DataForge AI, the team's own tool.",
          "Migrated existing AWS pipelines to Google Cloud, and moved data from Snowflake to BigQuery.",
          "Set up Airflow DAGs that load the lakehouse on a schedule or when an event arrives.",
          "Built a Python framework and web app that convert Power BI project files (PBIP) into LookML, so reports can move to Looker.",
          "Migrated the data governance project from Collibra to Google Cloud's Knowledge Catalog, using Python frameworks run from Cloud Shell.",
          "Implemented data quality rules in Snowflake with Data Metric Functions, built Power BI dashboards, and demonstrated them to the business team.",
        ],
        technologies: ["Google Cloud", "BigQuery", "Apache Airflow", "AWS", "Python", "PySpark", "SQL", "Snowflake", "Looker", "LookML", "Knowledge Catalog", "Cloud Shell", "Collibra", "Power BI"],
      },
    ],
  },
  {
    name: "ValueMomentum",
    logo: {
      src: null,
      alt: "ValueMomentum logo",
      path: "public/assets/companies/valuemomentum.svg",
    },
    roles: [
      {
        title: "Data Engineer",
        period: "Jan 2025 to Jun 2026",
        location: "Hyderabad, India",
        summary:
          "On the data lake team, moving an insurance platform from MarkLogic to an event-driven data lake on AWS.",
        highlights: [
          "Helped design and manage a medallion data lake on S3, with DataSync bringing source files in.",
          "Developed Glue jobs in PySpark that turn large volumes of complex XML into Parquet, with Apache Iceberg adding time travel, schema evolution and ACID transactions.",
          "Built event-driven pipelines with EventBridge, SQS, Lambda and Step Functions, so each run starts when data arrives.",
          "Created the Athena query layer that lets business users explore the data themselves.",
          "Added data quality checks and monitoring with Lambda and CloudWatch.",
          "Automated the AWS infrastructure end to end with Terraform, cutting manual deployment work.",
        ],
        technologies: ["Amazon S3", "AWS Glue", "PySpark", "Apache Iceberg", "Lambda", "Step Functions", "EventBridge", "Amazon SQS", "Athena", "CloudWatch", "DataSync", "Terraform", "Snowflake", "GitLab"],
      },
      {
        title: "Software Engineer, Trainee",
        period: "Aug 2023 to Jan 2025",
        location: "Hyderabad, India",
        summary:
          "On the Erie Insurance project, building an enterprise data hub that fed data marts in Amazon Redshift.",
        highlights: [
          "Created fact and dimension tables in Redshift for the data marts, loaded from XML converted to CSV with MarkLogic CoRB.",
          "Automated the batch jobs that upload files to S3, using shell scripts and Gradle tasks.",
          "Checked consistency between MarkLogic and Redshift, reaching over 95% accuracy through the transformation.",
          "Used MarkLogic to harmonize segmented XML files into one unified policy format before loading.",
        ],
        technologies: ["Amazon Redshift", "Amazon S3", "MarkLogic", "Data Hub Framework", "XQuery", "XSLT", "Shell", "Gradle"],
      },
    ],
  },
];
