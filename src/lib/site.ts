import { party, type Member } from "@/data/party";

const vercelProductionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const defaultSiteUrl = process.env.NODE_ENV === "development"
  ? "http://localhost:3000"
  : "https://new-lesson-eta.vercel.app";

/** Shared origin for canonical URLs, metadata, robots.txt, sitemap and JSON-LD. */
export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (vercelProductionDomain ? `https://${vercelProductionDomain}` : defaultSiteUrl),
).origin;

/** true → tell search engines not to index (use on staging/test servers). */
export const NOINDEX = process.env.NEXT_PUBLIC_NOINDEX === "true";

export const GOOGLE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined;

export const absoluteUrl = (path = "/") => new URL(path, `${SITE_URL}/`).toString();

export const pad = (n: number) => String(n).padStart(2, "0");

/** Removes the *accent* markers used in headings. */
export const plain = (value: string) => value.replace(/\*/g, "");

export const initials = (name: string) => name.trim()
  .replace(/^(?:นาย|นางสาว)\s+/, "")
  .split(/\s+/)
  .slice(0, 2)
  .map((word) => word.replace(/^[เแโใไ]/, "")[0])
  .join("")
  .toUpperCase();

export const LAYOUTS = ["a", "b", "c", "d"] as const;
export const HOME_MEMBER_LIMIT = 6;
export function homeMembers(): Member[] {
  return party.members.slice(0, HOME_MEMBER_LIMIT);
}
export const memberLayout = (m: Member, i: number) => m.layout ?? LAYOUTS[i % LAYOUTS.length];
export const memberAnchor = (i: number) => `member-${pad(i + 1)}`;
export const memberPath = (m: Member) => `/members/${encodeURIComponent(m.slug)}`;

export const findMember = (slug: string) => {
  // Prerendering can pass the URL-encoded segment, while requests can pass decoded params.
  const index = party.members.findIndex((m) => m.slug === slug || encodeURIComponent(m.slug) === slug);
  return index === -1 ? null : { member: party.members[index], index };
};

/** Social links that are real URLs (not "#"). */
export const realSocialUrls = () =>
  party.socials.map((s) => s.url).filter((u) => /^https?:\/\//.test(u));
