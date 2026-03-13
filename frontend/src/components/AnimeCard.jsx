import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getStatusStyle, truncate } from '../utils/helpers';

/**
 * AnimeCard — glassmorphism card with hover overlay showing "Watch Now".
 * Props:
 *   anime   — anime object
 *   size    — 'sm' | 'md' (default 'md')
 *   loading — show skeleton instead
 */
const AnimeCard = ({ anime, size = 'md', loading = false }) => {
  const [imgErr, setImgErr] = useState(false);

  if (loading) return <SkeletonCard size={size} />;
  if (!anime)  return null;

  const status  = getStatusStyle(anime.status);
  const heights = size === 'sm' ? 'h-48 sm:h-56' : 'h-64 sm:h-72 md:h-80';

  return (
    <Link
      to={`/anime/${anime.id}`}
      className="anime-card group relative block rounded-xl overflow-hidden bg-dark-700
                 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-vanime-900/50 hover:z-10"
      aria-label={`View ${anime.title}`}
    >
      {/* Poster image */}
      <div className={`relative ${heights} overflow-hidden`}>
        <img
          src={imgErr ? 'https://via.placeholder.com/300x450/111118/6d54ff?text=No+Image' : anime.poster}
          alt={anime.title}
          onError={() => setImgErr(true)}
          className="anime-card-img w-full h-full object-cover transition-transform duration-500"
          loading="lazy"
        />

        {/* Gradient bottom overlay always visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent" />

        {/* Status badge */}
        <div className="absolute top-2 left-2">
          <span className={`genre-badge ${status.classes}`}>{status.label}</span>
        </div>

        {/* Hover overlay — "Watch Now" button */}
        <div className="anime-card-overlay absolute inset-0 flex items-center justify-center
                        bg-dark-900/60 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-vanime-600 flex items-center justify-center
                            shadow-lg shadow-vanime-900/50 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
            <span className="text-white text-sm font-semibold">Watch Now</span>
          </div>
        </div>
      </div>

      {/* Card info */}
      <div className="p-3">
        <h3 className="text-white text-sm font-semibold leading-tight line-clamp-1 group-hover:text-vanime-300 transition-colors">
          {anime.title}
        </h3>
        <div className="flex items-center justify-between mt-1.5">
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span className="text-yellow-400 text-xs font-bold">{anime.rating}</span>
          </div>
          <span className="text-gray-500 text-xs">{anime.episodes} Eps</span>
        </div>

        {/* Genre tags */}
        {anime.genres?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {anime.genres.slice(0, 2).map((g) => (
              <span key={g} className="text-[10px] text-gray-400 bg-white/5 px-1.5 py-0.5 rounded-md">
                {g}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

/* ── Skeleton loader ─────────────────────────────────────────── */
const SkeletonCard = ({ size }) => {
  const heights = size === 'sm' ? 'h-48 sm:h-56' : 'h-64 sm:h-72 md:h-80';
  return (
    <div className="rounded-xl overflow-hidden bg-dark-700">
      <div className={`${heights} skeleton`} />
      <div className="p-3 space-y-2">
        <div className="h-4 skeleton rounded w-3/4" />
        <div className="h-3 skeleton rounded w-1/2" />
      </div>
    </div>
  );
};

export default AnimeCard;
