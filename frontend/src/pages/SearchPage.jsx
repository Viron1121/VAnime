import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import AnimeCard  from '../components/AnimeCard';
import GenreBadge from '../components/GenreBadge';
import { DUMMY_ANIME, GENRES } from '../utils/dummyData';
import { animeService }        from '../services/api';
import { debounce }            from '../utils/helpers';

const SORT_OPTIONS = [
  { value: 'popular',   label: 'Most Popular' },
  { value: 'rating',    label: 'Highest Rated' },
  { value: 'newest',    label: 'Newest First'  },
  { value: 'az',        label: 'A – Z'         },
];

/* ─── SearchPage ─────────────────────────────────────────────── */
const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q')     || '';
  const initialGenre = searchParams.get('genre') || '';
  const initialSort  = searchParams.get('sort')  || 'popular';

  const [query,    setQuery]   = useState(initialQuery);
  const [genre,    setGenre]   = useState(initialGenre);
  const [sort,     setSort]    = useState(initialSort);
  const [results,  setResults] = useState([]);
  const [loading,  setLoading] = useState(false);
  const [total,    setTotal]   = useState(0);

  // Gate so we only search when params actually change
  const doSearch = useCallback(
    debounce(async (q, g, s) => {
      setLoading(true);
      try {
        const res = await animeService.search(q, { genre: g, sort: s });
        const data = res.data?.data || res.data || [];
        setResults(data);
        setTotal(data.length);
      } catch {
        // Filter dummy data client-side
        let data = [...DUMMY_ANIME];
        if (q)      data = data.filter((a) => a.title.toLowerCase().includes(q.toLowerCase()));
        if (g)      data = data.filter((a) => a.genres?.includes(g));
        if (s === 'rating')  data.sort((a, b) => b.rating  - a.rating);
        if (s === 'newest')  data.sort((a, b) => b.year    - a.year);
        if (s === 'az')      data.sort((a, b) => a.title.localeCompare(b.title));
        setResults(data);
        setTotal(data.length);
      } finally {
        setLoading(false);
      }
    }, 400),
    []
  );

  useEffect(() => {
    doSearch(query, genre, sort);
  }, [query, genre, sort, doSearch]);

  // Sync URL params
  useEffect(() => {
    const params = {};
    if (query) params.q     = query;
    if (genre) params.genre = genre;
    if (sort)  params.sort  = sort;
    setSearchParams(params, { replace: true });
  }, [query, genre, sort, setSearchParams]);

  const handleGenreToggle = (g) => setGenre((prev) => (prev === g ? '' : g));

  return (
    <div className="min-h-screen bg-dark-900 pt-24">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Search header */}
        <div className="mb-8 animate-slide-up">
          <div className="relative max-w-2xl">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search anime by title…"
              className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-white
                         placeholder-gray-500 text-base outline-none focus:border-vanime-500/60
                         focus:ring-2 focus:ring-vanime-500/20 transition-all"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Filter row */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-dark-700 border border-white/10 text-gray-300 text-sm rounded-xl px-4 py-2.5
                       outline-none focus:border-vanime-500/50 cursor-pointer appearance-none pr-8
                       bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 20 20%22%3E%3Cpath stroke=%22%236b7280%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%221.5%22 d=%22M6 8l4 4 4-4%22/%3E%3C/svg%3E')]
                       bg-no-repeat bg-[length:1.25rem] bg-[right_0.5rem_center]"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          {/* Genre pills */}
          <div className="flex flex-wrap gap-2">
            {GENRES.slice(0, 8).map((g) => (
              <button
                key={g}
                onClick={() => handleGenreToggle(g)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200
                            ${genre === g
                              ? 'bg-vanime-600 border-vanime-500 text-white'
                              : 'bg-white/5 border-white/10 text-gray-400 hover:border-vanime-500/50 hover:text-vanime-300'}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 mb-6">
          {loading ? 'Searching…' : `${total} result${total !== 1 ? 's' : ''}${query ? ` for "${query}"` : ''}${genre ? ` in ${genre}` : ''}`}
        </p>

        {/* Results grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 12 }).map((_, i) => <AnimeCard key={i} loading />)}
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 animate-fade-in">
            {results.map((anime) => <AnimeCard key={anime.id} anime={anime} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center py-32 text-center gap-4 animate-fade-in">
            <svg className="w-20 h-20 text-vanime-600/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <p className="text-gray-400 text-lg font-semibold">No anime found</p>
            <p className="text-gray-600 text-sm">Try adjusting your search or filters</p>
            <button onClick={() => { setQuery(''); setGenre(''); }} className="btn-secondary mt-2">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
