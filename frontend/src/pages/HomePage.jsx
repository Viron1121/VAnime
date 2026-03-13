import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Carousel from '../components/Carousel';
import AnimeCard from '../components/AnimeCard';
import GenreBadge from '../components/GenreBadge';
import { DUMMY_ANIME, GENRES }  from '../utils/dummyData';
import { animeService }         from '../services/api';
import { getStatusStyle, truncate } from '../utils/helpers';

/* ─── Hero Banner ────────────────────────────────────────────── */
const HeroBanner = ({ anime, loading }) => {
  const navigate = useNavigate();
  if (loading) return <HeroSkeleton />;
  if (!anime)  return null;

  const status = getStatusStyle(anime.status);

  return (
    <div className="relative h-[75vh] min-h-[520px] w-full overflow-hidden">
      {/* Background image */}
      <img
        src={anime.banner || anime.poster}
        alt={anime.title}
        className="absolute inset-0 w-full h-full object-cover scale-105"
        style={{ filter: 'brightness(0.55)' }}
      />

      {/* Gradient overlays */}
      <div className="hero-gradient absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-20 max-w-3xl
                      animate-slide-up">
        {/* Badges */}
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-vanime-600 text-white shadow-lg">
            Trending #{anime.trending_rank}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/20 text-gray-200">
            {anime.year}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-3">
          {anime.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-3 text-sm text-gray-300 mb-4">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span className="font-bold text-yellow-400">{anime.rating}</span>
          </span>
          <span className="text-gray-500">•</span>
          <span>{anime.episodes} Episodes</span>
          <span className="text-gray-500">•</span>
          <span className={`genre-badge ${status.classes}`}>{status.label}</span>
        </div>

        {/* Genre pills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {anime.genres?.map((g) => (
            <GenreBadge key={g} genre={g} variant="solid" size="md" />
          ))}
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
          {truncate(anime.description, 180)}
        </p>

        {/* CTA buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(`/watch/${anime.id}?ep=1`)}
            className="btn-primary"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch Now
          </button>
          <Link to={`/anime/${anime.id}`} className="btn-secondary">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            More Info
          </Link>
        </div>
      </div>

      {/* Decorative side image */}
      <div className="absolute right-0 top-0 bottom-0 w-2/5 hidden lg:block opacity-30">
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-dark-900/80" />
      </div>
    </div>
  );
};

const HeroSkeleton = () => (
  <div className="h-[75vh] min-h-[520px] skeleton" />
);

/* ─── Recently Updated Episode Card ─────────────────────────── */
const RecentEpisodeCard = ({ anime, highlighted = false }) => (
  <Link
    to={`/watch/${anime.id}?ep=1`}
    className={`flex-shrink-0 w-52 sm:w-60 rounded-xl overflow-hidden group transition-all duration-300
                hover:scale-105 hover:shadow-2xl hover:shadow-vanime-900/40
                ${highlighted ? 'ring-2 ring-vanime-500' : ''}`}
  >
    <div className="relative h-36 sm:h-44 overflow-hidden bg-dark-700">
      <img
        src={anime.poster}
        alt={anime.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />

      {/* Status badge */}
      <span className={`absolute top-2 left-2 genre-badge ${getStatusStyle(anime.status).classes}`}>
        {getStatusStyle(anime.status).label}
      </span>

      {/* Play icon on hover */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100
                      transition-opacity bg-dark-900/50">
        <div className="w-12 h-12 rounded-full bg-vanime-600 flex items-center justify-center shadow-xl">
          <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
      </div>

      {/* Genre badges for highlighted */}
      {highlighted && anime.genres && (
        <div className="absolute bottom-2 left-2 flex gap-1">
          {anime.genres.slice(0, 2).map((g) => (
            <span key={g} className="text-[9px] px-1.5 py-0.5 rounded bg-vanime-600/80 text-white font-semibold">
              {g}
            </span>
          ))}
        </div>
      )}
    </div>

    {/* Info */}
    <div className={`p-3 ${highlighted ? 'bg-vanime-600/10 border border-vanime-500/20 border-t-0' : 'bg-dark-700'}`}>
      <h3 className={`text-sm font-semibold leading-tight line-clamp-1 ${highlighted ? 'text-vanime-300' : 'text-white'}`}>
        {anime.title}
      </h3>
      <div className="flex items-center justify-between mt-1.5">
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          <span className="text-yellow-400 text-xs font-bold">{anime.rating}</span>
        </div>
        <span className="text-gray-500 text-xs">{anime.episodes} Episodes</span>
      </div>

      {/* Progress bar if watching */}
      {anime.progress && (
        <div className="mt-2">
          <div className="flex justify-between text-[10px] text-gray-500 mb-1">
            <span>{anime.progress.watched} / {anime.progress.total} watched</span>
          </div>
          <div className="h-1 bg-dark-500 rounded-full overflow-hidden">
            <div
              className="h-full bg-vanime-500 rounded-full"
              style={{ width: `${(anime.progress.watched / anime.progress.total) * 100}%` }}
            />
          </div>
        </div>
      )}
      {!anime.progress && (
        <p className="text-gray-600 text-[10px] mt-1">0</p>
      )}
    </div>
  </Link>
);

/* ─── Genre Grid Section ─────────────────────────────────────── */
const GenreGrid = () => (
  <section className="mb-16">
    <h2 className="section-title mb-6">Browse by Genre</h2>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {GENRES.map((genre) => (
        <Link
          key={genre}
          to={`/search?genre=${encodeURIComponent(genre)}`}
          className="group relative py-6 rounded-xl border border-white/10 bg-white/3 hover:bg-vanime-600/10
                     hover:border-vanime-500/40 transition-all duration-200 overflow-hidden
                     flex items-center justify-center text-center"
        >
          <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors relative z-10">
            {genre}
          </span>
          {/* Subtle glow on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity
                          bg-gradient-to-br from-vanime-600/5 to-transparent" />
        </Link>
      ))}
    </div>
  </section>
);

/* ─── HomePage ───────────────────────────────────────────────── */
const HomePage = () => {
  const [trending,       setTrending]       = useState([]);
  const [recentEps,      setRecentEps]      = useState([]);
  const [popular,        setPopular]        = useState([]);
  const [heroAnime,      setHeroAnime]      = useState(null);
  const [loading,        setLoading]        = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        // Try real API first — fall back to dummy data
        const [trendingRes, popularRes] = await Promise.all([
          animeService.getTrending(),
          animeService.getPopular(),
        ]);
        const tData = trendingRes.data?.data || trendingRes.data || [];
        const pData = popularRes.data?.data || popularRes.data || [];
        setTrending(tData);
        setPopular(pData);
        setRecentEps(tData.slice(0, 5));
        setHeroAnime(tData[0] || DUMMY_ANIME[0]);
      } catch {
        // Fallback dummy data
        setTrending(DUMMY_ANIME);
        setPopular(DUMMY_ANIME.slice(0).reverse());
        setRecentEps(DUMMY_ANIME.slice(0, 5));
        setHeroAnime(DUMMY_ANIME[0]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Hero */}
      <HeroBanner anime={heroAnime} loading={loading} />

      {/* Main content */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">

        {/* Trending Now Carousel */}
        <div className="mb-14">
          <Carousel title="Trending Now" badge="Updated Daily" itemWidth={240}>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex-shrink-0 w-44 sm:w-52">
                    <AnimeCard loading />
                  </div>
                ))
              : trending.map((anime) => (
                  <div key={anime.id} className="flex-shrink-0 w-44 sm:w-52">
                    <AnimeCard anime={anime} size="sm" />
                  </div>
                ))
            }
          </Carousel>
        </div>

        {/* Recently Updated Episodes */}
        <section className="mb-14">
          <h2 className="section-title mb-6">Recently Updated Episodes</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="rounded-xl overflow-hidden bg-dark-700">
                    <div className="h-44 skeleton" />
                    <div className="p-3 space-y-2">
                      <div className="h-4 skeleton rounded w-3/4" />
                      <div className="h-3 skeleton rounded w-1/2" />
                    </div>
                  </div>
                ))
              : recentEps.map((anime) => (
                  <RecentEpisodeCard key={anime.id} anime={anime} highlighted={anime.highlighted} />
                ))
            }
          </div>
        </section>

        {/* Popular Anime */}
        <section className="mb-14">
          <h2 className="section-title mb-6">Popular Anime</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <AnimeCard key={i} loading />
                ))
              : popular.map((anime) => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))
            }
          </div>
        </section>

        {/* Browse by Genre */}
        <GenreGrid />
      </div>
    </div>
  );
};

export default HomePage;
