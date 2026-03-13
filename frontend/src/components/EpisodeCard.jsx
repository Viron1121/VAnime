import React, { useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * EpisodeCard — compact card showing a single episode with thumbnail.
 * Props:
 *   episode     — episode object { id, number, title, thumbnail, duration, is_filler }
 *   animeId     — parent anime ID for linking
 *   selected    — highlight as currently selected
 *   onSelect    — callback when clicked
 */
const EpisodeCard = ({ episode, animeId, selected = false, onSelect }) => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <Link
      to={`/watch/${animeId}?ep=${episode.number}`}
      onClick={onSelect}
      className={`flex gap-3 p-3 rounded-xl transition-all duration-200 group
                  ${selected
                    ? 'episode-card-selected bg-vanime-600/10 border border-vanime-500/30'
                    : 'hover:bg-white/5 border border-transparent'}`}
      aria-label={`Episode ${episode.number}: ${episode.title}`}
    >
      {/* Thumbnail */}
      <div className="relative flex-shrink-0 w-28 h-16 rounded-lg overflow-hidden bg-dark-600">
        <img
          src={imgErr ? 'https://via.placeholder.com/320x180/111118/6d54ff?text=EP' : episode.thumbnail}
          alt={`Episode ${episode.number}`}
          onError={() => setImgErr(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {/* Play icon overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-dark-900/50 opacity-0
                        group-hover:opacity-100 transition-opacity">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
        {/* Duration badge */}
        {episode.duration && (
          <span className="absolute bottom-1 right-1 text-[10px] bg-black/70 text-white px-1 rounded">
            {episode.duration}m
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs font-bold ${selected ? 'text-vanime-400' : 'text-gray-500'}`}>
            EP {episode.number}
          </span>
          {episode.is_filler && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
              Filler
            </span>
          )}
        </div>
        <p className={`text-sm font-medium leading-tight line-clamp-2 ${
          selected ? 'text-white' : 'text-gray-300 group-hover:text-white'
        } transition-colors`}>
          {episode.title}
        </p>
        {episode.aired_at && (
          <p className="text-[10px] text-gray-600 mt-1">
            {new Date(episode.aired_at).toLocaleDateString()}
          </p>
        )}
      </div>
    </Link>
  );
};

export default EpisodeCard;
