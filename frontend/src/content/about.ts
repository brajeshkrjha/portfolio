export const about = {
  heading: "I started with XML documents and grew into two clouds.",
  paragraphs: [
    "I joined ValueMomentum in August 2023, straight after a B.Tech in Information Technology. My first project was a MarkLogic data hub for a US insurer: harmonizing policy XML, checking it, and loading it into Amazon Redshift.",
    "That led to the cloud side of the same problem. I moved to the data lake team and helped migrate from MarkLogic to AWS, where I built event-driven pipelines that turned large volumes of XML into Parquet and Iceberg tables.",
    "In June 2026 I joined Advance Auto Parts in Hyderabad as a data engineer. I work on its lakehouse on Google Cloud, move pipelines and data across from AWS and Snowflake, and build Python tools for the slow parts, such as a converter that turns Power BI reports into LookML.",
    "I like infrastructure I can recreate from code, and checks that run inside the pipeline instead of after someone complains. Next, I want to work on machine learning pipelines and larger data problems.",
  ],
};

/** The record in the About section. `group` is the XML parent element. */
export const record: { group: string; field: string; value: string }[] = [
  { group: "work", field: "employer", value: "Advance Auto Parts" },
  { group: "work", field: "since", value: "2026-06" },
  { group: "domain", field: "current", value: "Auto parts retail" },
  { group: "domain", field: "previous", value: "US property and casualty insurance" },
  { group: "education", field: "degree", value: "B.Tech, Information Technology" },
  { group: "education", field: "college", value: "Bengal Institute of Technology" },
  { group: "education", field: "cgpa", value: "9.01" },
];
