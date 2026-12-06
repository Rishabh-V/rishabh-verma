/** Strip markdown / embed junk from synced social text for card display. */
export function isClutteredSocialText(text: string): boolean {
  if (!text) return true;
  return /\[!\[|\]\(https?:\/\/|pbs\.twimg\.com|!\[Image|x\.com\/VermaRishabh\)\s*\[/i.test(text);
}

export function cleanSocialText(text: string): string {
  if (!text) return "";

  let t = text
    .replace(/\[!\[[^\]]*]\([^)]+\)]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/@\w+/g, (m) => m)
    .replace(/\s+/g, " ")
    .trim();

  t = t
    .replace(/^Rishabh Verma\s*/i, "")
    .replace(/^@VermaRishabh\s*/i, "")
    .replace(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{1,2},?\s+\d{4}\s*/i, "")
    .replace(/^\d{1,2}\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}\s*/i, "")
    .trim();

  if (isClutteredSocialText(t)) return "";

  return t.length > 280 ? `${t.slice(0, 277)}…` : t;
}