// Content lives in projects.json (edited via the CMS at /admin).
import { z } from "astro/zod";
import raw from "./projects.json";

const ProjectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  stack: z.array(z.string()).default([]),
  href: z.url(),
});

export type Project = z.infer<typeof ProjectSchema>;

export const projects: Project[] = z.object({ projects: z.array(ProjectSchema) }).parse(raw).projects;
