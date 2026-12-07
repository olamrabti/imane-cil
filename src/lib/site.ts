const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://www.cil-kine.com` : "http://localhost:3000"),
);

export const absoluteUrl = (path = "/") => new URL(path, siteUrl).toString();
