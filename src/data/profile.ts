// Content lives in profile.json (edited via the CMS at /admin → Profile → Bio).
import { z } from "astro/zod";
import raw from "./profile.json";

const ProfileSchema = z.object({
  /** Plain text. A line break shows as written; a blank line starts a new paragraph. */
  bio: z.string().trim().min(1, "The bio can't be empty."),
});

const profile = ProfileSchema.parse(raw);

/** Paragraphs, each a list of lines. */
export const bioParagraphs: string[][] = profile.bio
  .split(/\n\s*\n/)
  .map((p) => p.split("\n").map((line) => line.replace(/\s+/g, " ").trim()).filter(Boolean));
