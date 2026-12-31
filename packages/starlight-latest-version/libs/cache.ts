import type { Source } from "./config";

const cacheExpirationMs = 60 * 60 * 1000;

const tagNameCache = new Map<string, TagNameCacheEntry>();

export function getCachedTagName(
  source: Source,
  fetchTagName: (source: Source) => Promise<string | undefined>
): Promise<string | undefined> {
  const cacheKey = getCacheKey(source);
  const cacheEntry = tagNameCache.get(cacheKey);

  if (cacheEntry && isCacheEntryFresh(cacheEntry, Date.now())) {
    return cacheEntry.tagName;
  }

  const tagName = fetchTagName(source);
  tagNameCache.set(cacheKey, { timestamp: Date.now(), tagName });
  tagName.catch(() => tagNameCache.delete(cacheKey));

  return tagName;
}

export function isCacheEntryFresh(
  entry: Pick<TagNameCacheEntry, "timestamp">,
  now: number
): boolean {
  return now - entry.timestamp < cacheExpirationMs;
}

function getCacheKey(source: Source): string {
  return `versionCache:${source.type}:${source.slug}`;
}

interface TagNameCacheEntry {
  timestamp: number;
  tagName: Promise<string | undefined>;
}
