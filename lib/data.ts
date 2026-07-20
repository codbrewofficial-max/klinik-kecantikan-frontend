import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { SiteConfig } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");

export function getSiteConfig(): SiteConfig {
  const raw = readFileSafe(path.join(DATA_DIR, "site-config.md"));
  const { data } = matter(raw);
  return {
    site_name: data.site_name ?? "Lentera Pasar",
    wa_number: data.wa_number ?? "",
    address: data.address,
    business_hours: data.business_hours,
    // Single source of truth for paid status, shared by SEO robots + Watermark + route guard.
    isPaid: Boolean(data.isPaid),
    value_props: Array.isArray(data.value_props) ? data.value_props : [],
  };
}

function readFileSafe(filePath: string): string {
  return fs.readFileSync(filePath, "utf8");
}
