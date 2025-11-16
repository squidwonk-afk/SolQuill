import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Filter, Clock, TrendingUp, User } from 'lucide-react';

interface Poem {
  id: string;
  wallet: string;
  style: string;
  content: string;
  likes: number;
  date: string;
  addOns: string[];
}

const mockPoems: Poem[] = [
  {
    id: '1',
    wallet: 'SoLQ...8Kx2',
    style: 'Tech Mystic',
    content: 'In binary dreams we trace the chain, Where cryptic keys unlock the rain. Through blocks of time, our stories flow, In neon codes, our spirits glow.',
    likes: 42,
    date: '2025-11-15',
    addOns: ['Archetype', 'Audio'],
  },
  {
    id: '2',
    wallet: 'Poet...Qr7L',
    style: 'Soul Deep',
    content: 'Your wallet speaks of journeys taken, Of trust once lost, now reawaken. Each transaction tells a tale, Of courage when systems fail.',
    likes: 38,
    date: '2025-11-14',
    addOns: ['Timeline'],
  },
  {
    id: '3',
    wallet: 'Degen...M9Pz',
    style: 'Funny',
    content: 'Your NFTs are quite a sight, You bought them all at crypto height. But now you hold with diamond hands, The rarest jpegs in all the lands! 😂',
    likes: 67,
    date: '2025-11-16',
    addOns: ['Horoscope', 'Totem'],
  },
  {
    id: '4',
    wallet: 'Verse...3TnK',
    style: 'Raw & Real',
    content: 'No sugar-coating, just the truth, Your wallet\'s seen both age and youth. From highs to lows, you\'ve stayed the course, A testament to crypto force.',
    likes: 51,
    date: '2025-11-13',
    addOns: ['Multi-Perspective', 'Remix'],
  },
  {
    id: '5',
    wallet: 'Chain...5Bx9',
    style: 'Tech Mystic',
    content: 'Consensus reached in digital night, Validators guard our shared light. Proof of stake in hearts aligned, On-chain forever, intertwined.',
    likes: 29,
    date: '2025-11-15',
    addOns: ['Duel'],
  },
  {
    id: '6',
    wallet: 'Crypto...7Wp4',
    style: 'Soul Deep',
    content: 'Each block a memory, each hash a dream, Together we build this shared stream. Decentralized but unified, In code we trust, verified.',
    likes: 44,
    date: '2025-11-12',
    addOns: ['Audio', 'Archetype'],
  },
];

export function ScrapbookPage() {
  const [filter, setFilter] = useState<'all' | 'date' | 'likes'>('all');
  const [styleFilter, setStyleFilter] = useState<string>('all');
  const [likedPoems, setLikedPoems] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    setLikedPoems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const sortedPoems = [...mockPoems].sort((a, b) => {
    if (filter === 'likes') return b.likes - a.likes;
    if (filter === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime();
    return 0;
  });

  const filteredPoems = styleFilter === 'all' 
    ? sortedPoems 
    : sortedPoems.filter(p => p.style === styleFilter);

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl mb-4 glitch-text" data-text="Community Scrapbook">
            Community Scrapbook
          </h1>
          <p className="text-xl text-gray-400">
            Discover and celebrate poems from the SolQuill community
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="cyber-card mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-cyan-400" />
              <span className="text-gray-400">Sort by:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    filter === 'all'
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                      : 'bg-purple-900/20 text-gray-400 hover:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('date')}
                  className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                    filter === 'date'
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                      : 'bg-purple-900/20 text-gray-400 hover:text-white'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  Latest
                </button>
                <button
                  onClick={() => setFilter('likes')}
                  className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                    filter === 'likes'
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                      : 'bg-purple-900/20 text-gray-400 hover:text-white'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  Top Liked
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-400">Style:</span>
              <select
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
                className="px-4 py-2 rounded-lg bg-purple-900/20 border border-purple-500/30 text-white focus:border-cyan-500 focus:outline-none"
              >
                <option value="all">All Styles</option>
                <option value="Tech Mystic">Tech Mystic</option>
                <option value="Soul Deep">Soul Deep</option>
                <option value="Funny">Funny</option>
                <option value="Raw & Real">Raw & Real</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Poems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPoems.map((poem, index) => (
            <motion.div
              key={poem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="cyber-card group hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-gray-400">{poem.wallet}</span>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-purple-500/20 text-purple-300">
                  {poem.style}
                </span>
              </div>

              {/* Poem Content */}
              <div className="mb-4 p-4 rounded-lg bg-black/30 border border-cyan-500/20 min-h-[150px]">
                <p className="text-sm leading-relaxed font-mono">
                  {poem.content}
                </p>
              </div>

              {/* Add-ons */}
              {poem.addOns.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-2">
                  {poem.addOns.map((addOn, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-500/30"
                    >
                      {addOn}
                    </span>
                  ))}
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-purple-500/20">
                <span className="text-xs text-gray-500">{poem.date}</span>
                <button
                  onClick={() => toggleLike(poem.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                    likedPoems.has(poem.id)
                      ? 'bg-pink-500/20 text-pink-400'
                      : 'bg-purple-900/20 text-gray-400 hover:text-pink-400'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${likedPoems.has(poem.id) ? 'fill-current' : ''}`}
                  />
                  <span className="text-sm">
                    {poem.likes + (likedPoems.has(poem.id) ? 1 : 0)}
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all">
            Load More Poems
          </button>
        </motion.div>
      </div>
    </div>
  );
}
