import { siteInfo } from "../data/siteInfo";

function withoutTrailingSlash(path: string): string {
  return path.length > 1 ? path.replace(/\/$/, "") : path;
}

/**
 *  Turns a path such as "/about-us" into "https://wagoncabs.lk/about-us".
 * */
export function toAbsoluteUrl(path: string): string {
  const url = new URL(path, siteInfo.siteUrl);
  url.pathname = withoutTrailingSlash(url.pathname);
  return url.href;
}

/**
 *  Whether a navigation link points at the page the visitor is on.
 * */
export function isCurrentPage(linkHref: string, currentPath: string): boolean {
  return withoutTrailingSlash(linkHref) === withoutTrailingSlash(currentPath);
}
