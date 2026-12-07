export function normalizeSiteOrigin(configuredUrl: string | undefined, isProduction: boolean) {
  const configured = configuredUrl?.trim();
  if (!configured) return isProduction ? undefined : "http://localhost:3000";

  try {
    const url = new URL(configured);
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    if (isProduction && (url.protocol !== "https:" || ["localhost", "127.0.0.1", "::1"].includes(url.hostname))) return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}
