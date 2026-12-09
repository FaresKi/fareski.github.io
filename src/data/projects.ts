export type Project = {
  title: string;
  description: string;
  stack: string[];
  href: string;
};

export const projects: Project[] = [
  {
    title: "Serverless & Cloud Computing",
    description:
      "Serverless functions that create and destroy EC2 instances on demand.",
    stack: ["Node.js", "AWS Lambda", "GitLab CI", "Terraform", "MySQL"],
    href: "https://gitlab.com/neovendo",
  },
  {
    title: "Lambda-architecture Data Pipeline",
    description:
      "A big-data project imitating a Lambda architecture, with a streaming pipeline built on Kafka and Spark.",
    stack: ["Spark", "Kafka", "Scala", "Cassandra", "Java"],
    href: "https://github.com/FaresKi/Scala-Project",
  },
  {
    title: "Studizi, a collaborative tutoring platform",
    description:
      "Full-stack & DevOps work on a collaborative tutoring platform for students, hosted on AWS.",
    stack: ["Node.js", "Nuxt.js", "Terraform", "Docker", "PostgreSQL", "AWS", "Jest", "SonarQube"],
    href: "https://gitlab.com/studizi/studizi-backend",
  },
];
