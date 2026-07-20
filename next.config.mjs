import fs from "node:fs";
import path from "node:path";

function readIsPaid() {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "site-config.md"),
      "utf8"
    );
    const match = raw.match(/^isPaid:\s*(true|false)\s*$/m);
    return match ? match[1] === "true" : false;
  } catch {
    return false;
  }
}

const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_IS_PAID: String(readIsPaid()),
  },
};

export default nextConfig;
