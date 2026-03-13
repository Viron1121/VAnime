/**
 * Comprehensive dummy data for development / demo purposes.
 * Replace with API calls once the Laravel backend is connected.
 */

export const GENRES = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy',
  'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life',
  'Sports', 'Supernatural', 'Thriller',
];

export const DUMMY_ANIME = [
  {
    id: 1,
    title: 'Shadow Chronicles',
    status: 'ongoing',
    rating: 9.2,
    episodes: 24,
    year: 2026,
    genres: ['Action', 'Fantasy', 'Adventure'],
    description:
      'In a world where shadows hold unimaginable power, a young warrior discovers their destiny to protect the realm from an ancient evil that threatens to consume everything.',
    poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1920&h=600&fit=crop',
    trending_rank: 1,
  },
  {
    id: 2,
    title: "Warrior's Path",
    status: 'ongoing',
    rating: 9.5,
    episodes: 48,
    year: 2025,
    genres: ['Action', 'Drama'],
    description:
      'A legendary warrior embarks on a path of redemption, facing trials that will test both strength and spirit.',
    poster: 'https://images.unsplash.com/photo-1608889335491-ba6d9c028be7?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1608889335491-ba6d9c028be7?w=1920&h=600&fit=crop',
    trending_rank: 2,
    progress: { watched: 20, total: 48 },
  },
  {
    id: 3,
    title: 'Fantasy Realm',
    status: 'ongoing',
    rating: 8.7,
    episodes: 24,
    year: 2025,
    genres: ['Fantasy', 'Adventure'],
    description:
      'An enchanting journey through magical lands where mythical creatures and ancient magic shape destiny.',
    poster: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=1920&h=600&fit=crop',
    trending_rank: 3,
  },
  {
    id: 4,
    title: 'Blade of Honor',
    status: 'ongoing',
    rating: 9.0,
    episodes: 26,
    year: 2026,
    genres: ['Historical', 'Action'],
    description:
      'Set in feudal Japan, a dishonored samurai seeks to restore his family name through blood and steel.',
    poster: 'https://images.unsplash.com/photo-1580227974546-fbd48825d991?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1580227974546-fbd48825d991?w=1920&h=600&fit=crop',
    trending_rank: 4,
    highlighted: true,
  },
  {
    id: 5,
    title: 'School Days Eternal',
    status: 'completed',
    rating: 8.4,
    episodes: 12,
    year: 2024,
    genres: ['Slice of Life', 'Romance'],
    description:
      'A nostalgic story of friendship, love, and the fleeting moments that define our high school years.',
    poster: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1920&h=600&fit=crop',
    trending_rank: 5,
  },
  {
    id: 6,
    title: 'Neon Genesis',
    status: 'completed',
    rating: 8.9,
    episodes: 12,
    year: 2025,
    genres: ['Sci-Fi', 'Cyberpunk', 'Drama'],
    description:
      'In the neon-lit streets of Neo Tokyo, a hacker uncovers a conspiracy that could reshape the future of humanity in this cyberpunk thriller.',
    poster: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1920&h=600&fit=crop',
    trending_rank: 6,
  },
  {
    id: 7,
    title: 'Dragon Storm',
    status: 'ongoing',
    rating: 8.1,
    episodes: 36,
    year: 2026,
    genres: ['Fantasy', 'Action'],
    description:
      'Dragons have returned to the realm and one young rider must unite humans and dragons before war destroys everything.',
    poster: 'https://images.unsplash.com/photo-1546961342-ea5f62d5a27b?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1546961342-ea5f62d5a27b?w=1920&h=600&fit=crop',
    trending_rank: 7,
  },
  {
    id: 8,
    title: 'Crimson Moon',
    status: 'upcoming',
    rating: 7.8,
    episodes: 13,
    year: 2026,
    genres: ['Horror', 'Supernatural'],
    description:
      'When the moon turns blood red, ancient demons rise and only a cursed hunter can send them back to the abyss.',
    poster: 'https://images.unsplash.com/photo-1446776709462-d6b525c57bd3?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1446776709462-d6b525c57bd3?w=1920&h=600&fit=crop',
    trending_rank: 8,
  },
];

export const DUMMY_EPISODES = (animeId) =>
  Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    anime_id: animeId,
    number: i + 1,
    title: `Episode ${i + 1}: ${['The Beginning', 'Awakening', 'Trial by Fire', 'Revelation', 'The Dark Path', 'Shattered Bonds', 'Resurrection', 'Into the Abyss', 'The Final Stand', 'Breaking Dawn', 'New Horizons', 'Epilogue'][i]}`,
    duration: Math.floor(Math.random() * 6) + 22,
    thumbnail: `https://images.unsplash.com/photo-${1578632767115 + i * 1000000}-351597cf2477?w=320&h=180&fit=crop`,
    aired_at: new Date(2026, 0, i * 7 + 1).toISOString(),
    is_filler: i === 5 || i === 9,
  }));

export const DUMMY_WATCHLIST = [
  { ...DUMMY_ANIME[1], progress: { watched: 20, total: 48 }, added_at: '2026-03-01' },
  { ...DUMMY_ANIME[0], progress: { watched: 10, total: 24 }, added_at: '2026-03-05' },
  { ...DUMMY_ANIME[5], progress: { watched: 12, total: 12 }, added_at: '2026-02-20' },
  { ...DUMMY_ANIME[3], progress: { watched: 5,  total: 26 }, added_at: '2026-03-08' },
];

export const DUMMY_COMMENTS = [
  { id: 1, user: { name: 'Kazuto_S', avatar: 'https://i.pravatar.cc/40?u=1' }, text: 'The animation quality in this episode was absolutely stunning! 🔥', likes: 42, time: '2h ago' },
  { id: 2, user: { name: 'AnimeQueen', avatar: 'https://i.pravatar.cc/40?u=2' }, text: 'I can\'t believe that plot twist at the end. Didn\'t see it coming at all!', likes: 28, time: '4h ago' },
  { id: 3, user: { name: 'Otaku_Pro', avatar: 'https://i.pravatar.cc/40?u=3' }, text: 'Best episode of the season by far. The music was perfect too.', likes: 17, time: '6h ago' },
  { id: 4, user: { name: 'SakuraMaru', avatar: 'https://i.pravatar.cc/40?u=4' }, text: 'The character development has been incredible throughout this arc.', likes: 11, time: '8h ago' },
];
