import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import VideoPlayer  from '../components/VideoPlayer';
import EpisodeCard  from '../components/EpisodeCard';
import { DUMMY_ANIME, DUMMY_EPISODES, DUMMY_COMMENTS } from '../utils/dummyData';
import { animeService } from '../services/api';
import { truncate }     from '../utils/helpers';

/* ─── Comment component ──────────────────────────────────────── */
const Comment = ({ comment }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex gap-3 py-4 border-b border-white/5 last:border-0 group">
      <img
        src={comment.user.avatar}
        alt={comment.user.name}
        className="w-9 h-9 rounded-full flex-shrink-0 object-cover ring-2 ring-vanime-500/30"
      />
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-white">{comment.user.name}</span>
          <span className="text-xs text-gray-600">{comment.time}</span>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">{comment.text}</p>
        <button
          onClick={() => setLiked((v) => !v)}
          className={`flex items-center gap-1.5 mt-2 text-xs transition-colors ${
            liked ? 'text-vanime-400' : 'text-gray-600 hover:text-gray-400'
          }`}
        >
          <svg className="w-3.5 h-3.5" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
          {liked ? comment.likes + 1 : comment.likes}
        </button>
      </div>
    </div>
  );
};

/* ─── WatchPage ──────────────────────────────────────────────── */
const WatchPage = () => {
  const { id }             = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate           = useNavigate();
  const currentEpNum       = Number(searchParams.get('ep') || 1);

  const [anime,    setAnime]    = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [comment,  setComment]  = useState('');
  const [comments, setComments] = useState(DUMMY_COMMENTS);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [animeRes, epsRes] = await Promise.all([
          animeService.getById(id),
          animeService.getEpisodes(id),
        ]);
        setAnime(animeRes.data?.data || animeRes.data);
        setEpisodes(epsRes.data?.data || epsRes.data || []);
      } catch {
        const found = DUMMY_ANIME.find((a) => a.id === Number(id)) || DUMMY_ANIME[0];
        setAnime(found);
        setEpisodes(DUMMY_EPISODES(found.id));
      } finally {
        setLoading(false);
      }
    };
    load();
    window.scrollTo(0, 0);
  }, [id]);

  const currentEpisode = episodes.find((e) => e.number === currentEpNum) || episodes[0];
  const nextEpisode    = episodes.find((e) => e.number === currentEpNum + 1);
  const prevEpisode    = episodes.find((e) => e.number === currentEpNum - 1);

  const goToEpisode = useCallback((epNum) => {
    setSearchParams({ ep: epNum });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setSearchParams]);

  const submitComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setComments((prev) => [
      {
        id: Date.now(),
        user: { name: 'You', avatar: 'https://i.pravatar.cc/40?u=me' },
        text: comment.trim(),
        likes: 0,
        time: 'Just now',
      },
      ...prev,
    ]);
    setComment('');
  };

  if (loading) return (
    <div className="min-h-screen bg-dark-900 pt-20 flex items-center justify-center">
      <div className="text-vanime-400 animate-pulse-slow text-lg font-semibold">Loading episode…</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-900 pt-16">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-4">
          <button onClick={() => navigate(`/anime/${id}`)} className="hover:text-white transition-colors">
            {anime?.title}
          </button>
          <span className="mx-2">›</span>
          <span className="text-gray-300">Episode {currentEpNum}</span>
        </nav>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">

          {/* ── Left: Video + Info + Comments ── */}
          <div>
            {/* Video player */}
            <VideoPlayer
              src={currentEpisode?.video_url || null}
              poster={currentEpisode?.thumbnail || anime?.banner || anime?.poster}
              onEnded={() => nextEpisode && goToEpisode(nextEpisode.number)}
            />

            {/* Episode navigation */}
            <div className="flex items-center justify-between mt-4 gap-3">
              <button
                onClick={() => prevEpisode && goToEpisode(prevEpisode.number)}
                disabled={!prevEpisode}
                className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
                </svg>
                Prev Episode
              </button>

              <div className="text-center">
                <p className="text-white font-semibold text-sm">{currentEpisode?.title}</p>
                <p className="text-gray-500 text-xs">Episode {currentEpNum} of {episodes.length}</p>
              </div>

              <button
                onClick={() => nextEpisode && goToEpisode(nextEpisode.number)}
                disabled={!nextEpisode}
                className="btn-primary disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Next Episode
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>

            {/* Anime info panel */}
            {anime && (
              <div className="mt-6 glass-card p-6 animate-fade-in">
                <div className="flex gap-4">
                  <img
                    src={anime.poster}
                    alt={anime.title}
                    className="w-16 h-24 object-cover rounded-lg flex-shrink-0"
                  />
                  <div>
                    <h2 className="text-white font-bold text-lg mb-1">{anime.title}</h2>
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                        {anime.rating}
                      </span>
                      <span>•</span>
                      <span>{anime.episodes} Episodes</span>
                    </div>
                    <p className="text-gray-500 text-xs leading-relaxed">
                      {truncate(anime.description, 180)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Comments / Discussion */}
            <section className="mt-8">
              <h3 className="text-lg font-bold text-white mb-4">Discussion</h3>

              {/* Comment form */}
              <form onSubmit={submitComment} className="flex gap-3 mb-6">
                <img
                  src="https://i.pravatar.cc/40?u=me"
                  alt="You"
                  className="w-9 h-9 rounded-full flex-shrink-0"
                />
                <div className="flex-1 flex gap-2">
                  <input
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Add a comment…"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white
                               placeholder-gray-600 outline-none focus:border-vanime-500/50 focus:ring-1 focus:ring-vanime-500/30
                               transition-all"
                  />
                  <button type="submit" className="btn-primary px-4">Post</button>
                </div>
              </form>

              {/* Comments list */}
              <div className="glass-card px-4">
                {comments.map((c) => <Comment key={c.id} comment={c} />)}
              </div>
            </section>
          </div>

          {/* ── Right: Episode sidebar ── */}
          <div className="xl:max-h-[calc(100vh-100px)] xl:overflow-y-auto no-scrollbar xl:sticky xl:top-20">
            <div className="glass-card p-4">
              <h3 className="text-base font-bold text-white mb-3 pb-2 border-b border-white/10">
                Episodes — {anime?.title}
              </h3>
              <div className="space-y-1">
                {episodes.map((ep) => (
                  <EpisodeCard
                    key={ep.id}
                    episode={ep}
                    animeId={id}
                    selected={ep.number === currentEpNum}
                    onSelect={() => goToEpisode(ep.number)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchPage;
