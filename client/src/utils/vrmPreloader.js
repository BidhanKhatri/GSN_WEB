/**
 * Shared singleton preloader for `/models/gsn-student.vrm` so the first-visit
 * loading screen streams & caches the binary once with real byte progress,
 * and `AboutCharacterCanvas` parses the cached ArrayBuffer immediately with
 * zero duplicate network downloads.
 */
const vrmPromiseCache = new Map();
const vrmBufferCache = new Map();

export function getPreloadedVrmBuffer(url) {
  return vrmBufferCache.get(url) || null;
}

export function getPreloadedVrmPromise(url) {
  return vrmPromiseCache.get(url) || null;
}

/**
 * Fetch and cache a VRM binary as an ArrayBuffer while reporting normalized
 * progress (0..1) via `onProgress`.
 */
export function preloadVrmBuffer(url = '/models/gsn-student.vrm', onProgress) {
  if (!url || typeof window === 'undefined' || typeof fetch === 'undefined') {
    onProgress?.(1);
    return Promise.resolve(null);
  }

  if (vrmBufferCache.has(url)) {
    onProgress?.(1);
    return Promise.resolve(vrmBufferCache.get(url));
  }

  if (vrmPromiseCache.has(url)) {
    return vrmPromiseCache.get(url).then((buf) => {
      onProgress?.(1);
      return buf;
    });
  }

  const promise = fetch(url)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Failed to fetch VRM (${response.status})`);
      }

      const contentLengthHeader = response.headers.get('content-length');
      const totalBytes = contentLengthHeader ? Number(contentLengthHeader) : 0;

      if (!response.body || !totalBytes || Number.isNaN(totalBytes)) {
        const buffer = await response.arrayBuffer();
        vrmBufferCache.set(url, buffer);
        onProgress?.(1);
        return buffer;
      }

      const reader = response.body.getReader();
      const chunks = [];
      let received = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          received += value.byteLength;
          onProgress?.(Math.min(1, received / totalBytes));
        }
      }

      const merged = new Uint8Array(received);
      let offset = 0;
      for (const chunk of chunks) {
        merged.set(chunk, offset);
        offset += chunk.byteLength;
      }

      const buffer = merged.buffer;
      vrmBufferCache.set(url, buffer);
      onProgress?.(1);
      return buffer;
    })
    .catch(() => {
      vrmPromiseCache.delete(url);
      onProgress?.(1);
      return null;
    });

  vrmPromiseCache.set(url, promise);
  return promise;
}
