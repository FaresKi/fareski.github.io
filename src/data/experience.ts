// Content lives in experience.json (edited via the CMS at /admin).
// This module validates it at build time so a bad edit fails the build with a clear message.
import { z } from "astro/zod";
import raw from "./experience.json";

const monthYear = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4}$/;
const optional = (s: z.ZodString) =>
  z.preprocess((v) => (v === "" || v === null ? undefined : v), s.optional());

const RoleSchema = z.object({
  company: z.string().min(1),
  /** Path under public/, e.g. "/logos/axa.svg". Omit to show the initial. */
  logo: optional(z.string()),
  role: z.string().min(1),
  team: optional(z.string()),
  kind: z.string().min(1),
  location: z.string().min(1),
  start: z.string().regex(monthYear, 'Use "Mon YYYY", e.g. "Oct 2023"'),
  end: z.string().refine((v) => v === "Present" || monthYear.test(v), 'Use "Mon YYYY" or "Present"'),
  stack: z.array(z.string()).default([]),
  highlights: z.array(z.string()).default([]),
});

const EducationSchema = z.object({
  school: z.string().min(1),
  logo: optional(z.string()),
  degree: z.string().min(1),
  start: z.string().min(1),
  end: z.string().min(1),
});

const FileSchema = z.object({
  roles: z.array(RoleSchema),
  education: z.array(EducationSchema).default([]),
});

export type Role = z.infer<typeof RoleSchema>;
export type Education = z.infer<typeof EducationSchema>;

const data = FileSchema.parse(raw);
export const experience: Role[] = data.roles;
export const education: Education[] = data.education;
