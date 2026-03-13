import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * GenreBadge — clickable genre pill that navigates to search/genre page.
 * Props:
 *   genre     — genre string
 *   variant   — 'outline' | 'solid' (default 'outline')
 *   size      — 'sm' | 'md' | 'lg' (default 'md')
 *   onClick   — optional override callback
 */
const GenreBadge = ({ genre, variant = 'outline', size = 'md', onClick }) => {
  const navigate = useNavigate();

  const variantClasses = {
    outline: 'border border-white/20 text-gray-300 bg-white/5 hover:border-vanime-500/60 hover:text-vanime-300 hover:bg-vanime-500/10',
    solid:   'border border-vanime-500/40 text-vanime-300 bg-vanime-500/15 hover:bg-vanime-500/25',
  };

  const sizeClasses = {
    sm:  'text-[10px] px-2 py-0.5',
    md:  'text-xs px-3 py-1',
    lg:  'text-sm px-4 py-2',
  };

  const handleClick = (e) => {
    e.preventDefault();
    if (onClick) {
      onClick(genre);
    } else {
      navigate(`/search?genre=${encodeURIComponent(genre)}`);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`genre-badge rounded-full font-semibold transition-all duration-200
                  hover:scale-105 active:scale-95 cursor-pointer
                  ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      {genre}
    </button>
  );
};

export default GenreBadge;
