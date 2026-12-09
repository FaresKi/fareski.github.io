import type { Role } from "@/data/experience";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Oct 2023" → months since year 0. "Present" → the current month. */
function toMonthIndex(label: string): number {
  if (label === "Present") {
    const now = new Date();
    return now.getUTCFullYear() * 12 + now.getUTCMonth();
  }
  const [mon, year] = label.split(" ");
  const m = MONTHS.indexOf(mon);
  if (m === -1 || !year) throw new Error(`Unrecognised date "${label}", expected e.g. "Oct 2023"`);
  return Number(year) * 12 + m;
}

/** Inclusive month count, the way LinkedIn counts it (Oct 2023 – Dec 2026 = 3 years 3 months). */
export function monthsBetween(start: string, end: string): number {
  return toMonthIndex(end) - toMonthIndex(start) + 1;
}

export function formatDuration(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} ${y === 1 ? "year" : "years"}`);
  if (m) parts.push(`${m} ${m === 1 ? "month" : "months"}`);
  return parts.join(" ");
}

export function yearOf(label: string): string {
  return label === "Present" ? "now" : label.split(" ").at(-1)!;
}

export function yearRange(start: string, end: string): string {
  const a = yearOf(start);
  const b = yearOf(end);
  return a === b ? a : `${a}–${b}`;
}

export type CompanyGroup = {
  company: string;
  logo?: string;
  /** Newest first, as in the data file. */
  roles: Role[];
  start: string;
  end: string;
  months: number;
};

/** Merge consecutive roles at the same company into one group. */
export function groupByCompany(roles: Role[]): CompanyGroup[] {
  const groups: CompanyGroup[] = [];
  for (const role of roles) {
    const last = groups.at(-1);
    if (last && last.company === role.company) {
      last.roles.push(role);
      last.logo ??= role.logo;
    } else {
      groups.push({ company: role.company, logo: role.logo, roles: [role], start: "", end: "", months: 0 });
    }
  }
  for (const g of groups) {
    g.end = g.roles[0].end;
    g.start = g.roles.at(-1)!.start;
    g.months = monthsBetween(g.start, g.end);
  }
  return groups;
}
