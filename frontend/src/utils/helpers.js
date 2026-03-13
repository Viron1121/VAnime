/* ─── Format helpers ─────────────────────────────────────────── */

/**
 * Truncate a string to a given length with an ellipsis.
 */
export const truncate = (str, maxLength = 120) => {
  if (!str) return '';
  return str.length > maxLength ? `${str.slice(0, maxLength)}…` : str;
};

/**
 * Format a number as a compact string (1000 → 1k).
 */
export const formatCount = (num) => {
  if (!num) return '0';
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}k`;
  return String(num);
};

/**
 * Convert minutes to a human-readable duration string.
 */
export const formatDuration = (minutes) => {
  if (!minutes) return 'N/A';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
};

/* ─── Image helpers ──────────────────────────────────────────── */

/**
 * Return a poster URL (works with AniList CDN or a fallback placeholder).
 */
export const getPosterUrl = (url, size = 'large') => {
  if (!url) return `https://via.placeholder.com/300x450/111118/6d54ff?text=No+Image`;
  return url;
};

/**
 * Return a banner URL with fallback.
 */
export const getBannerUrl = (url) => {
  if (!url) return `https://via.placeholder.com/1920x600/111118/6d54ff?text=No+Banner`;
  return url;
};

/* ─── Badge / status helpers ─────────────────────────────────── */

/**
 * Map a status string to display text and Tailwind colour classes.
 */
export const getStatusStyle = (status) => {
  const map = {
    ongoing:    { label: 'Ongoing',   classes: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
    completed:  { label: 'Completed', classes: 'bg-vanime-600/20 text-vanime-400 border-vanime-500/30' },
    upcoming:   { label: 'Upcoming',  classes: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
    hiatus:     { label: 'Hiatus',    classes: 'bg-red-500/20 text-red-400 border-red-500/30' },
  };
  return map[status?.toLowerCase()] || map.upcoming;
};

/**
 * Return a Tailwind colour class based on rating.
 */
export const getRatingColor = (rating) => {
  if (rating >= 9) return 'text-green-400';
  if (rating >= 7) return 'text-yellow-400';
  if (rating >= 5) return 'text-orange-400';
  return 'text-red-400';
};

/* ─── Misc ───────────────────────────────────────────────────── */

/**
 * Returns a random item from an array.
 */
export const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

/**
 * Debounce a function.
 */
export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};
