export interface HanziCharJson {
  strokes: string[];
  medians: number[][][];
  radStrokes?: number[];
}

const MAX_HANZI_CACHE_ENTRIES = 60;
const memoryCache = new Map<string, HanziCharJson>();

function putHanziCache(char: string, data: HanziCharJson): void {
  if (memoryCache.has(char)) {
    memoryCache.delete(char);
  }
  while (memoryCache.size >= MAX_HANZI_CACHE_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey === undefined) break;
    memoryCache.delete(oldestKey);
  }
  memoryCache.set(char, data);
}

export function clearHanziCache(): void {
  memoryCache.clear();
}

const CDN_BASE = 'https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0';

async function fetchJson(url: string): Promise<HanziCharJson> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  const data = (await res.json()) as HanziCharJson;
  if (!data || !Array.isArray(data.strokes) || !Array.isArray(data.medians)) {
    throw new Error(`Invalid hanzi data payload from ${url}`);
  }
  return data;
}

/**
 * Custom charDataLoader for HanziWriter:
 * 1. Returns instant cached character data when already loaded.
 * 2. Loads bundled local JSON from `./hanzi-data/<char>.json` (100% offline & instant
 *    on both Vite dev server and Electron `app://xuehanzi/`).
 * 3. Falls back to jsDelivr CDN for any custom/non-HSK character not bundled locally.
 */
export function loadHanziCharData(
  char: string,
  onComplete: (data: HanziCharJson) => void,
  onError?: (err?: unknown) => void,
): void {
  const cached = memoryCache.get(char);
  if (cached) {
    // Refresh LRU recency
    memoryCache.delete(char);
    memoryCache.set(char, cached);
    onComplete(cached);
    return;
  }

  const encoded = encodeURIComponent(char);
  const localUrl = `./hanzi-data/${encoded}.json`;
  const cdnUrl = `${CDN_BASE}/${encoded}.json`;

  fetchJson(localUrl)
    .catch(() => fetchJson(cdnUrl))
    .then((data) => {
      putHanziCache(char, data);
      onComplete(data);
    })
    .catch((err) => {
      if (onError) {
        onError(err);
      }
    });
}
