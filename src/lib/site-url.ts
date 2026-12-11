/**
 * The public address of the site. No domain has been confirmed, so nothing is
 * hard-coded: set NEXT_PUBLIC_SITE_URL before launch (see README).
 */
function resolveSiteUrl(): URL | null {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return null;
  try {
    return new URL(/^https?:\/\//.test(value) ? value : `https://${value}`);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid URL: "${value}"`);
  }
}

/** null until the live domain is configured. */
export const configuredSiteUrl = resolveSiteUrl();

/** Always usable, for resolving relative metadata URLs. */
export const siteUrl = configuredSiteUrl ?? new URL("http://localhost:3000");
