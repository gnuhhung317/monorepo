/**
 * Vite plugin that substitutes %%AUTHOR_NAME%% and %%SITE_URL%% in every HTML entry point.
 *
 * Two reasons these must come from src/config.ts rather than being typed into the markup:
 * the header `.site-name` is static and prerendering never rewrites it, and the public
 * fonts/Signature-subset.woff2 is culled to exactly the glyphs of the author name — a name
 * typed directly into HTML can silently render as tofu. `SITE_URL` already drives canonical,
 * og:url, sitemap and the API CORS origin, so a literal fourth copy here would drift.
 */

import { type Plugin } from "vite";
import { SITE_TITLE, SITE_URL } from "../src/config.js";

const TOKENS: Record<string, string> = {
  "%%AUTHOR_NAME%%": SITE_TITLE,
  "%%SITE_URL%%": SITE_URL,
};

export function siteIdentityPlugin(): Plugin {
  return {
    name: "site-identity",
    enforce: "post",
    transformIndexHtml(html) {
      let out = html;
      for (const [token, value] of Object.entries(TOKENS)) out = out.replaceAll(token, value);
      return out;
    },
  };
}
