import type { Media } from "./types";

const certificate = (file: string, alt: string): Media => ({
  src: `/assets/certifications/${file}`,
  alt,
  path: `public/assets/certifications/${file}`,
});

export const certification = {
  name: "AWS Certified Cloud Practitioner",
  issuer: "Amazon Web Services",
  issued: "Jun 14, 2025",
  expires: "Jun 14, 2028",
  image: certificate("aws-cloud-practitioner.jpg", "AWS Certified Cloud Practitioner certificate"),
  /** The public link on LinkedIn. Swap in a Credly link if you have one. */
  verifyUrl: "https://drive.google.com/file/d/1CRTtUDlJqNB-QlMlfh7SwFYfczbip7Kc/view" as string | null,
};

/** Names, dates and hours are as printed on each certificate. */
export const courses = [
  { name: "Taming Big Data with Apache Spark and Python", completed: "June 2024", hours: "7 hours", image: certificate("udemy-spark.jpg", "Spark course certificate") },
  { name: "HashiCorp Certified: Terraform Associate 2025", completed: "February 2025", hours: "21.5 hours", image: certificate("udemy-terraform.jpg", "Terraform course certificate") },
  { name: "The Complete Python Bootcamp", completed: "June 2025", hours: "22 hours", image: certificate("udemy-python.jpg", "Python course certificate") },
  { name: "LangChain: Develop LLM powered applications", completed: "June 2025", hours: "12 hours", image: certificate("udemy-langchain.jpg", "LangChain course certificate") },
  { name: "Amazon Q Developer for Programmers and DevOps", completed: "June 2025", hours: "4 hours", image: certificate("udemy-amazon-q.jpg", "Amazon Q course certificate") },
];

export const milestones = [
  { title: "Toycathon grand finale", detail: "Reached the final round while at college." },
  { title: "Smart India Hackathon", detail: "Took part during my B.Tech." },
  { title: "B.Tech in Information Technology, CGPA 9.01", detail: "Bengal Institute of Technology, Kolkata, 2019 to 2023." },
];
