import { Router } from "express";

const router = Router();

const MONTH_MAP: Record<string, number> = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
};

// Patterns to detect birth date in Wikipedia extract text
const DATE_PATTERNS = [
  // "(14 March 1879" — most common Wikipedia intro format (no "born" keyword)
  /\((\d{1,2})\s+(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{4})/i,
  /\((january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2}),?\s+(\d{4})/i,
  // "born 14 March 1879" / "born March 14, 1879"
  /born\s+(?:on\s+)?(\d{1,2})\s+(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{4})/i,
  /born\s+(?:on\s+)?(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2}),?\s+(\d{4})/i,
  // "(born 14 March 1879)"
  /\(born\s+(\d{1,2})\s+(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{4})/i,
  /\(born\s+(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2}),?\s+(\d{4})/i,
  // "born ... ; June 1, 1926" — name-alias pattern (e.g. Marilyn Monroe)
  /born\s+[^;]+;\s+(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2}),?\s+(\d{4})/i,
  // "born ... ; 1 June 1926"
  /born\s+[^;]+;\s+(\d{1,2})\s+(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{4})/i,
  // ISO-ish: "1879-03-14"
  /\b(\d{4})-(\d{2})-(\d{2})\b/,
];

// Female pronoun / keyword heuristics
const FEMALE_SIGNALS = /\b(she|her|hers|herself|actress|queen|princess|duchess|empress|abbess|nun|priestess|congresswoman|senator\s+(?:she)|woman|women|female|lady|dame)\b/i;

interface BiographyResult {
  found: boolean;
  title?: string;
  description?: string;
  birthDay?: number;
  birthMonth?: number;
  birthYear?: number;
  gender?: string;
  error?: string;
}

async function searchWikipedia(name: string): Promise<BiographyResult> {
  const baseUrl = "https://en.wikipedia.org/w/api.php";

  // Step 1: Search for the article title
  const searchParams = new URLSearchParams({
    action: "query",
    list: "search",
    srsearch: name,
    srlimit: "3",
    format: "json",
    origin: "*",
  });

  const searchRes = await fetch(`${baseUrl}?${searchParams}`);
  if (!searchRes.ok) {
    return { found: false, error: "Wikipedia search request failed" };
  }
  const searchData = await searchRes.json() as any;
  const results = searchData?.query?.search;
  if (!results || results.length === 0) {
    return { found: false };
  }

  const title: string = results[0].title;

  // Step 2: Fetch page extract + page props (for birth date)
  const pageParams = new URLSearchParams({
    action: "query",
    titles: title,
    prop: "extracts|pageprops|revisions",
    exintro: "true",
    explaintext: "true",
    rvprop: "content",
    rvslots: "main",
    rvsection: "0",
    ppprop: "wikibase_item",
    format: "json",
    origin: "*",
    redirects: "1",
  });

  const pageRes = await fetch(`${baseUrl}?${pageParams}`);
  if (!pageRes.ok) {
    return { found: false, error: "Wikipedia page request failed" };
  }
  const pageData = await pageRes.json() as any;
  const pages = pageData?.query?.pages;
  const page = pages ? Object.values(pages)[0] as any : null;
  if (!page || page.missing !== undefined) {
    return { found: false };
  }

  const extract: string = page.extract || "";
  const description: string = extract.split("\n")[0]?.slice(0, 200) || "";

  // Step 3: Try to parse birth date from extract text
  let birthDay: number | undefined;
  let birthMonth: number | undefined;
  let birthYear: number | undefined;

  for (const pattern of DATE_PATTERNS) {
    const m = extract.match(pattern);
    if (!m) continue;

    // ISO pattern: yyyy-mm-dd
    if (/^\d{4}$/.test(m[1])) {
      const y = parseInt(m[1], 10);
      const mo = parseInt(m[2], 10);
      const d = parseInt(m[3], 10);
      if (y > 1000 && mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
        birthYear = y;
        birthMonth = mo;
        birthDay = d;
        break;
      }
    }

    // "DD MonthName YYYY"
    if (/^\d{1,2}$/.test(m[1]) && /^[a-z]/i.test(m[2])) {
      const d = parseInt(m[1], 10);
      const mo = MONTH_MAP[m[2].toLowerCase()];
      const y = parseInt(m[3], 10);
      if (mo && d >= 1 && d <= 31 && y > 1000) {
        birthDay = d;
        birthMonth = mo;
        birthYear = y;
        break;
      }
    }

    // "MonthName DD, YYYY"
    if (/^[a-z]/i.test(m[1]) && /^\d{1,2}$/.test(m[2])) {
      const mo = MONTH_MAP[m[1].toLowerCase()];
      const d = parseInt(m[2], 10);
      const y = parseInt(m[3], 10);
      if (mo && d >= 1 && d <= 31 && y > 1000) {
        birthDay = d;
        birthMonth = mo;
        birthYear = y;
        break;
      }
    }
  }

  // Step 4: Guess gender from pronouns in extract
  const gender = FEMALE_SIGNALS.test(extract) ? "female" : "male";

  if (!birthDay || !birthMonth || !birthYear) {
    return { found: false, title, description };
  }

  return {
    found: true,
    title,
    description,
    birthDay,
    birthMonth,
    birthYear,
    gender,
  };
}

router.get("/biography", async (req, res) => {
  const name = (req.query.name as string | undefined)?.trim();
  if (!name) {
    res.status(400).json({ found: false, error: "name query parameter is required" });
    return;
  }

  try {
    const result = await searchWikipedia(name);
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "biography lookup failed");
    res.status(500).json({ found: false, error: "Internal server error" });
  }
});

export default router;
