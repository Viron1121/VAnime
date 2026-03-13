import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import AnimeCard from '../components/AnimeCard';
import EpisodeCard from '../components/EpisodeCard';
import GenreBadge from '../components/GenreBadge';
import { DUMMY_ANIME, DUMMY_EPISODES } from '../utils/dummyData';
import { animeService, watchlistService } from '../services/api';
import { getStatusStyle, truncate } from '../utils/helpers';

/* ─── Skeleton ───────────────────────────────────────────────── */
const DetailSkeleton = () => (
  <div className="min-h-screen bg-dark-900 animate-fade-in">
    <div className="h-72 skeleton" />
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
      <div className="h-8 skeleton rounded w-1/3" />
      <div className="h-4 skeleton rounded w-1/4" />
      <div className="h-24 skeleton rounded" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => <AnimeCard key={i} loading />)}
      </div>
    </div>
  </div>
);

/* ─── AnimeDetailPage ─────────────────────────────────────────── */
const AnimeDetailPage = () => {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const [anime,      setAnime]      = useState(null);
  const [episodes,   setEpisodes]   = useState([]);
  const [related,    setRelated]    = useState([]);
  const [inWatchlist,setInWatchlist]= useState(false);
  const [loading,    setLoading]    = useState(true);
  const [showAll,    setShowAll]    = useState(false);

  useEffect(() => {
    setLoading(true);
    const load = async () => {
      try {
        const [animeRes, epsRes, relatedRes] = await Promise.all([
          animeService.getById(id),
          animeService.getEpisodes(id),
          animeService.getAll({ limit: 6 }),
        ]);
        setAnime(animeRes.data?.data || animeRes.data);
        setEpisodes(epsRes.data?.data || epsRes.data || []);
        setRelated((relatedRes.data?.data || relatedRes.data || []).slice(0, 6));
      } catch {
        const found = DUMMY_ANIME.find((a) => a.id === Number(id)) || DUMMY_ANIME[0];
        setAnime(found);
        setEpisodes(DUMMY_EPISODES(found.id));
        setRelated(DUMMY_ANIME.filter((a) => a.id !== found.id).slice(0, 6));
      } finally {
        setLoading(false);
      }
    };
    load();
    window.scrollTo(0, 0);
  }, [id]);

  const toggleWatchlist = async () => {
    try {
      if (inWatchlist) {
        await watchlistService.remove(id);
      } else {
        await watchlistService.add(id);
      }
      setInWatchlist((v) => !v);
    } catch {
      setInWatchlist((v) => !v); // optimistic for demo
    }
  };

  if (loading) return <DetailSkeleton />;
  if (!anime)  return <p className="text-center text-gray-400 pt-40">Anime not found.</p>;

  const status        = getStatusStyle(anime.status);
  const visibleEps    = showAll ? episodes : episodes.slice(0, 6);

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Banner */}
      <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
        <img
          src={anime.banner || anime.poster}
          alt={anime.title}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.4)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/70 to-transparent" />

        {/* Anime thumbnail + title overlay */}
        <div className="relative z-10 h-full flex items-end pb-8 px-6 sm:px-12 lg:px-20">
          <div className="flex items-end gap-6">
            <img
              src={anime.poster}
              alt={anime.title}
              className="hidden sm:block w-32 md:w-40 rounded-xl shadow-2xl border border-white/10 flex-shrink-0"
            />
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-2">
                {anime.title}
              </h1>
              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-300 mb-3">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span className="font-bold text-yellow-400">{anime.rating}</span>
                </span>
                <span className="text-gray-500">•</span>
                <span>{anime.year}</span>
                <span className="text-gray-500">•</span>
                <span className={`genre-badge ${status.classes}`}>{status.label}</span>
              </div>
              {/* Genre badges */}
              <div className="flex flex-wrap gap-2">
                {anime.genres?.map((g) => (
                  <GenreBadge key={g} genre={g} variant="solid" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 mb-10 animate-slide-up">
          <button
            onClick={() => navigate(`/watch/${id}?ep=1`)}
            className="btn-primary"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch Now
          </button>
          <button
            onClick={toggleWatchlist}
            className={`btn-secondary ${inWatchlist ? 'border-vanime-500/60 text-vanime-400' : ''}`}
          >
            {inWatchlist ? (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                In Watchlist
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
                </svg>
                Add to Watchlist
              </>
            )}
          </button>
        </div>

        {/* Synopsis */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-white mb-3">Synopsis</h2>
          <p className="text-gray-400 leading-relaxed max-w-4xl">{anime.description}</p>
          <div className="flex gap-6 mt-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              {anime.episodes} Episodes
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              {anime.year}
            </span>
          </div>
        </section>

        {/* Episodes */}
        {episodes.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-white mb-4">Episodes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {visibleEps.map((ep) => (
                <EpisodeCard key={ep.id} episode={ep} animeId={id} />
              ))}
            </div>
            {episodes.length > 6 && (
              <button
                onClick={() => setShowAll((v) => !v)}
                className="mt-5 btn-secondary mx-auto"
              >
                {showAll ? 'Show Less' : `Show All ${episodes.length} Episodes`}
              </button>
            )}
          </section>
        )}

        {/* You May Also Like */}
        {related.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-white mb-5">You May Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {related.map((a) => (
                <AnimeCard key={a.id} anime={a} size="sm" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default AnimeDetailPage;
