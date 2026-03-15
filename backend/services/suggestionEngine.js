const { MENU_ITEMS } = require('./menu');

function extractKeywords(text) {
  if (!text) return [];
  const lower = text.toLowerCase();
  const tokens = lower
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const stopwords = new Set([
    'i',
    'want',
    'something',
    'with',
    'and',
    'a',
    'an',
    'the',
    'please',
    'for',
    'me',
    'to',
    'you',
    'it',
    'that',
    'like',
  ]);

  return tokens.filter((t) => !stopwords.has(t));
}

function scoreItemAgainstKeywords(item, keywords) {
  if (!keywords.length) return 0;
  const tagSet = new Set(item.tags);
  let score = 0;
  keywords.forEach((kw) => {
    if (tagSet.has(kw)) {
      score += 2;
    } else {
      for (const tag of tagSet) {
        if (tag.includes(kw) || kw.includes(tag)) {
          score += 1;
          break;
        }
      }
    }
  });
  return score;
}

function getTopSuggestionsFromText(text, limit = 3) {
  const keywords = extractKeywords(text);
  const scored = MENU_ITEMS.map((item) => ({
    item,
    score: scoreItemAgainstKeywords(item, keywords),
  }));

  scored.sort((a, b) => b.score - a.score);

  const filtered = scored.filter((s) => s.score > 0);
  const top = (filtered.length ? filtered : scored).slice(0, limit);

  return top.map((s) => s.item);
}

module.exports = {
  extractKeywords,
  getTopSuggestionsFromText,
};

