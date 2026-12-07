/**
 * Universal temporary redirect.
 *
 * While this outage page is in service, every request path on du.edu or any
 * of its subdomains is sent to the homepage of that same host, which shows the
 * outage message. For example, https://law.du.edu/admissions?x=1 goes to
 * https://law.du.edu/.
 *
 * - du.edu redirects always use https.
 * - The host comes from X-Forwarded-Host (set by a CDN or load balancer) or
 *   Host. Only du.edu hosts (and localhost, for development) are trusted, so
 *   the redirect can never point at another domain. Any other host is sent to
 *   the server's own homepage.
 * - 307 marks the redirect as temporary, and "no-store" keeps browsers and
 *   CDNs from caching it after the outage ends.
 * - Query strings are dropped.
 */
import { NextResponse, type NextRequest } from "next/server";

const TRUSTED_HOST = /^(?:[a-z0-9-]+\.)*du\.edu$|^localhost$|^127\.0\.0\.1$/i;

function firstHeaderValue(request: NextRequest, name: string) {
  return request.headers.get(name)?.split(",")[0].trim() || undefined;
}

export function proxy(request: NextRequest) {
  const home = request.nextUrl.clone();
  home.pathname = "/";
  home.search = "";

  const requestedHost =
    firstHeaderValue(request, "x-forwarded-host") ??
    firstHeaderValue(request, "host");
  const hostname = requestedHost?.replace(/:\d+$/, "");

  if (requestedHost && hostname && TRUSTED_HOST.test(hostname)) {
    const isDu = /du\.edu$/i.test(hostname);
    // du.edu sites are HTTPS-only. Next.js fills in X-Forwarded-Proto from its
    // own connection, which is plain HTTP behind a TLS-terminating CDN.
    const proto = isDu
      ? "https"
      : (firstHeaderValue(request, "x-forwarded-proto") ??
        home.protocol.replace(":", ""));
    home.protocol = `${proto}:`;
    home.host = requestedHost;
    if (isDu && !/:\d+$/.test(requestedHost)) home.port = "";
  }

  const response = NextResponse.redirect(home, 307);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  // Every path except the homepage itself and the files the homepage needs
  // (Next.js build assets and the site icon).
  matcher: ["/((?!_next/|icon\\.svg$).+)"],
};
