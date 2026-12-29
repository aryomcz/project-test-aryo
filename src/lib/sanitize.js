// Hoisted module-level RegExps (js-hoist-regexp)
const DANGEROUS_BLOCK_TAGS_REGEX =
  /<\s*(script|style|iframe|object|embed|form|noscript)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi;
const DANGEROUS_VOID_OR_SELF_CLOSING_REGEX =
  /<\s*(script|style|iframe|object|embed|input|button|textarea|select|meta|link|base)\b[^>]*\/?>/gi;
const INLINE_EVENT_HANDLER_REGEX =
  /\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;
const DANGEROUS_PROTOCOL_ATTR_REGEX =
  /(\s+(?:href|src)\s*=\s*)(?:"\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^"]*"|'\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^']*'|(?:\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^\s>]*))/gi;
const ANCHOR_TARGET_BLANK_REGEX = /<a\b([^>]*\btarget\s*=\s*["']?_blank["']?[^>]*)>/gi;
const REL_ATTR_REGEX = /\brel\s*=/i;

/**
 * Validate banner URL override to allow only http(s) or single-slash relative paths.
 * @param {string | null | undefined} rawUrl
 * @returns {string | null}
 */
export function sanitizeBannerUrl(rawUrl) {
  if (!rawUrl) return null;

  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Allow relative local paths with a single leading slash (disallow protocol-relative "//")
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Strip dangerous tags, inline handlers, and unsafe URLs from upstream HTML content.
 * @param {string} html
 * @returns {string}
 */
export function sanitizeHtmlContent(html) {
  if (!html) return "";

  let cleaned = html
    .replace(DANGEROUS_BLOCK_TAGS_REGEX, "")
    .replace(DANGEROUS_VOID_OR_SELF_CLOSING_REGEX, "")
    .replace(INLINE_EVENT_HANDLER_REGEX, "")
    .replace(DANGEROUS_PROTOCOL_ATTR_REGEX, '$1"#"');

  cleaned = cleaned.replace(ANCHOR_TARGET_BLANK_REGEX, (match, attrs) => {
    if (REL_ATTR_REGEX.test(attrs)) {
      return match;
    }
    return `<a${attrs} rel="noopener noreferrer">`;
  });

  return cleaned;
}
