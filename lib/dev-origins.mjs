/**
 * Exact hostnames trusted by the Next.js development server.
 * @param {Record<string, string | undefined>} env
 */
export function getDevAllowedOrigins(env = process.env) {
  const values = [env.NEXT_PUBLIC_SITE_URL, env.NEXTAUTH_URL, env.DEV_ALLOWED_ORIGINS];
  const hosts = values.flatMap(value => (value ?? "").split(/[\s,]+/)).flatMap(value => {
    if (!value || value.includes("*")) return [];
    try {
      const url = new URL(value.includes("://") ? value : `https://${value}`);
      if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return [];
      return [url.hostname];
    } catch {
      return [];
    }
  });
  return [...new Set(hosts)];
}
