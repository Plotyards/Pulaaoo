const store = new Map();

/**
 * Lightweight Express middleware for caching GET JSON responses in memory.
 * @param {number} ttlMs
 */
export const cacheMiddleware = (ttlMs = 30000) => (req, res, next) => {
  if (req.method !== 'GET') return next();
  const key = req.originalUrl;
  const cached = store.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    res.setHeader('X-Cache', 'HIT');
    return res.json(cached.payload);
  }

  const origJson = res.json.bind(res);
  res.json = (body) => {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      store.set(key, { payload: body, expiresAt: Date.now() + ttlMs });
      res.setHeader('X-Cache', 'MISS');
    }
    return origJson(body);
  };
  next();
};

export const invalidateCachePrefix = (prefix) => {
  for (const key of store.keys()) {
    if (key.startsWith(prefix)) store.delete(key);
  }
};
