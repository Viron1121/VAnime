import React, { useEffect, useState } from 'react';
import { Link }                       from 'react-router-dom';
import { DUMMY_WATCHLIST }            from '../utils/dummyData';
import { watchlistService }           from '../services/api';
import { getStatusStyle }             from '../utils/helpers';

/* ─── WatchlistCard ──────────────────────────────────────────── */
const WatchlistCard = ({ entry, onRemove }) => {
  const pct    = entry.progress
    ? Math.round((entry.progress.watched / entry.progress.total) * 100)
    : 0;
  const status = getStatusStyle(entry.status);

  return (
    <div className="glass-card p-4 flex gap-4 group hover:border-vanime-500/30 transition-all animate-fade-in">
      {/* Poster */}
      <Link to={`/anime/${entry.id}`} className="flex-shrink-0">
        <img
          src={entry.poster}
          alt={entry.title}
          className="w-20 h-28 object-cover rounded-lg shadow-lg group-hover:scale-105 transition-transform"
        />
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/anime/${entry.id}`}>
            <h3 className="text-white font-semibold text-base hover:text-vanime-300 transition-colors">
              {entry.title}
            </h3>
          </Link>
          <button
            onClick={() => onRemove(entry.id)}
            className="flex-shrink-0 p-1.5 rounded-lg text-gray-600 hover:text-red-400
                       hover:bg-red-400/10 transition-all"
            aria-label="Remove from watchlist"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
          </button>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-gray-400">
          <div className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span className="text-yellow-400 font-semibold">{entry.rating}</span>
          </div>
          <span>•</span>
          <span>{entry.episodes} Episodes</span>
          <span>•</span>
          <span className={`genre-badge ${status.classes}`}>{status.label}</span>
        </div>

        {/* Genre tags */}
        <div className="flex flex-wrap gap-1 mt-2">
          {entry.genres?.slice(0, 3).map((g) => (
            <span key={g} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-gray-400">
              {g}
            </span>
          ))}
        </div>

        {/* Progress */}
        {entry.progress && (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>{entry.progress.watched} / {entry.progress.total} watched</span>
              <span className="font-semibold text-vanime-400">{pct}%</span>
            </div>
            <div className="h-1.5 bg-dark-500 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-vanime-600 to-vanime-400 rounded-full transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="flex gap-2 mt-4">
          <Link
            to={`/watch/${entry.id}?ep=${(entry.progress?.watched || 0) + 1}`}
            className="btn-primary text-xs px-3 py-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
            {entry.progress?.watched ? 'Continue' : 'Start Watching'}
          </Link>
          <Link to={`/anime/${entry.id}`} className="btn-secondary text-xs px-3 py-1.5">
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

/* ─── WatchlistPage ──────────────────────────────────────────── */
const WatchlistPage = () => {
  const [list,    setList]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy,  setSortBy]  = useState('added');

  useEffect(() => {
    const load = async () => {
      try {
        const res  = await watchlistService.getAll();
        setList(res.data?.data || res.data || []);
      } catch {
        setList(DUMMY_WATCHLIST);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleRemove = async (animeId) => {
    try {
      await watchlistService.remove(animeId);
    } catch { /* ignore for demo */ }
    setList((prev) => prev.filter((a) => a.id !== animeId));
  };

  const sortedList = [...list].sort((a, b) => {
    if (sortBy === 'rating')   return b.rating - a.rating;
    if (sortBy === 'progress') {
      const pa = a.progress ? a.progress.watched / a.progress.total : 0;
      const pb = b.progress ? b.progress.watched / b.progress.total : 0;
      return pb - pa;
    }
    return 0; // 'added' — preserve insertion order
  });

  const ongoing   = sortedList.filter((a) => a.status === 'ongoing'   && a.progress);
  const completed = sortedList.filter((a) => a.status === 'completed' || (a.progress?.watched === a.progress?.total));
  const others    = sortedList.filter(
    (a) => !ongoing.includes(a) && !completed.includes(a)
  );

  /* Stats */
  const totalWatched = list.reduce((acc, a) => acc + (a.progress?.watched || 0), 0);
  const totalEps     = list.reduce((acc, a) => acc + (a.progress?.total   || a.episodes || 0), 0);

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 animate-slide-up">
          <div>
            <h1 className="text-3xl font-black text-white">My Watchlist</h1>
            <p className="text-gray-500 text-sm mt-1">
              {list.length} anime · {totalWatched}/{totalEps} episodes watched
            </p>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-dark-700 border border-white/10 text-gray-300 text-sm rounded-xl px-4 py-2.5
                       outline-none focus:border-vanime-500/50 cursor-pointer"
          >
            <option value="added">Recently Added</option>
            <option value="rating">Highest Rated</option>
            <option value="progress">Progress</option>
          </select>
        </div>

        {/* Stats row */}
        {!loading && list.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 animate-fade-in">
            {[
              { label: 'In Watchlist', value: list.length, icon: '📌' },
              { label: 'Ongoing',      value: ongoing.length,   icon: '▶️' },
              { label: 'Completed',    value: completed.length, icon: '✅' },
              { label: 'Ep. Watched',  value: totalWatched,     icon: '🎬' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card p-4 text-center">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-black text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass-card p-4 flex gap-4">
                <div className="w-20 h-28 skeleton rounded-lg flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-5 skeleton rounded w-1/3" />
                  <div className="h-4 skeleton rounded w-1/4" />
                  <div className="h-2 skeleton rounded w-full mt-4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && list.length === 0 && (
          <div className="flex flex-col items-center py-32 gap-4 text-center animate-fade-in">
            <svg className="w-24 h-24 text-vanime-600/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
            </svg>
            <p className="text-gray-400 text-xl font-semibold">Your watchlist is empty</p>
            <p className="text-gray-600 text-sm">Find anime to watch and add them here</p>
            <Link to="/" className="btn-primary mt-2">Browse Anime</Link>
          </div>
        )}

        {/* Ongoing section */}
        {!loading && ongoing.length > 0 && (
          <section className="mb-10">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" />
              Currently Watching
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {ongoing.map((entry) => (
                <WatchlistCard key={entry.id} entry={entry} onRemove={handleRemove} />
              ))}
            </div>
          </section>
        )}

        {/* Others */}
        {!loading && others.length > 0 && (
          <section className="mb-10">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-vanime-400 inline-block" />
              Saved
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {others.map((entry) => (
                <WatchlistCard key={entry.id} entry={entry} onRemove={handleRemove} />
              ))}
            </div>
          </section>
        )}

        {/* Completed */}
        {!loading && completed.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
              Completed
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {completed.map((entry) => (
                <WatchlistCard key={entry.id} entry={entry} onRemove={handleRemove} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default WatchlistPage;
