import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlitchButton } from './GlitchButton';
import { Swords, Users, Trophy, ThumbsUp, Zap } from 'lucide-react';

interface Duel {
  id: string;
  poet1: { wallet: string; verse: string; votes: number };
  poet2: { wallet: string; verse: string; votes: number };
  status: 'active' | 'completed';
  round: number;
  totalRounds: number;
}

const mockDuels: Duel[] = [
  {
    id: '1',
    poet1: {
      wallet: 'SoLQ...8Kx2',
      verse: 'In chains of trust, our futures bind, Through cryptographic peace of mind.',
      votes: 24,
    },
    poet2: {
      wallet: 'Poet...Qr7L',
      verse: 'Decentralized our hearts unite, In blocks we write our shared light.',
      votes: 31,
    },
    status: 'active',
    round: 2,
    totalRounds: 3,
  },
  {
    id: '2',
    poet1: {
      wallet: 'Degen...M9Pz',
      verse: 'HODL strong through market swings, Diamond hands, the profits bring! 💎',
      votes: 45,
    },
    poet2: {
      wallet: 'Verse...3TnK',
      verse: 'Paper hands will fold and flee, But true believers hold the key.',
      votes: 38,
    },
    status: 'active',
    round: 3,
    totalRounds: 3,
  },
];

export function PoetryDuelPage() {
  const [selectedDuel, setSelectedDuel] = useState<string | null>(null);
  const [voted, setVoted] = useState<Set<string>>(new Set());

  const handleVote = (duelId: string, poet: 'poet1' | 'poet2') => {
    setVoted(prev => new Set(prev).add(`${duelId}-${poet}`));
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl mb-4 glitch-text" data-text="Poetry Duels">
            Poetry Duels
          </h1>
          <p className="text-xl text-gray-400">
            Witness epic battles of words on the blockchain
          </p>
        </motion.div>

        {/* Create Duel Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="cyber-card mb-12 bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-2 border-pink-500/50"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h2 className="text-2xl mb-2 flex items-center gap-2">
                <Swords className="w-6 h-6 text-pink-400" />
                Challenge a Poet
              </h2>
              <p className="text-gray-400">
                Start a poetry duel and let the community decide the winner
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl text-pink-400 mb-2">0.12 SOL</div>
              <GlitchButton variant="secondary">
                <Swords className="w-5 h-5" />
                Create Duel
              </GlitchButton>
            </div>
          </div>
        </motion.div>

        {/* Active Duels */}
        <div className="space-y-8">
          {mockDuels.map((duel, index) => (
            <motion.div
              key={duel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="cyber-card hover:shadow-[0_0_40px_rgba(168,85,247,0.4)] transition-all"
            >
              {/* Duel Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-cyan-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center">
                    <Swords className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl">Duel #{duel.id}</h3>
                    <p className="text-sm text-gray-400">
                      Round {duel.round} of {duel.totalRounds}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-pink-500/20 border border-pink-500/50">
                  <Zap className="w-4 h-4 text-pink-400" />
                  <span className="text-pink-400">{duel.status === 'active' ? 'Live' : 'Completed'}</span>
                </div>
              </div>

              {/* Duel Arena */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Poet 1 */}
                <motion.div
                  className={`p-6 rounded-lg border-2 transition-all ${
                    voted.has(`${duel.id}-poet1`)
                      ? 'border-cyan-500 bg-cyan-500/10 shadow-[0_0_20px_rgba(0,255,255,0.3)]'
                      : 'border-purple-500/30 bg-purple-900/10'
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-cyan-400" />
                      <span className="text-cyan-400">{duel.poet1.wallet}</span>
                    </div>
                    <Trophy className="w-5 h-5 text-yellow-500" />
                  </div>

                  <div className="mb-6 p-4 rounded-lg bg-black/30 border border-cyan-500/20 min-h-[120px]">
                    <p className="font-mono text-sm leading-relaxed">
                      {duel.poet1.verse}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="w-4 h-4 text-cyan-400" />
                      <span className="text-xl text-cyan-400">{duel.poet1.votes}</span>
                      <span className="text-sm text-gray-500">votes</span>
                    </div>
                    <GlitchButton
                      onClick={() => handleVote(duel.id, 'poet1')}
                      disabled={voted.has(`${duel.id}-poet1`) || voted.has(`${duel.id}-poet2`)}
                      variant="primary"
                    >
                      Vote
                    </GlitchButton>
                  </div>
                </motion.div>

                {/* VS Divider */}
                <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <motion.div
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-2xl shadow-[0_0_30px_rgba(168,85,247,0.8)]"
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    VS
                  </motion.div>
                </div>

                {/* Poet 2 */}
                <motion.div
                  className={`p-6 rounded-lg border-2 transition-all ${
                    voted.has(`${duel.id}-poet2`)
                      ? 'border-pink-500 bg-pink-500/10 shadow-[0_0_20px_rgba(255,0,255,0.3)]'
                      : 'border-purple-500/30 bg-purple-900/10'
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-pink-400" />
                      <span className="text-pink-400">{duel.poet2.wallet}</span>
                    </div>
                    <Trophy className="w-5 h-5 text-yellow-500" />
                  </div>

                  <div className="mb-6 p-4 rounded-lg bg-black/30 border border-pink-500/20 min-h-[120px]">
                    <p className="font-mono text-sm leading-relaxed">
                      {duel.poet2.verse}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="w-4 h-4 text-pink-400" />
                      <span className="text-xl text-pink-400">{duel.poet2.votes}</span>
                      <span className="text-sm text-gray-500">votes</span>
                    </div>
                    <GlitchButton
                      onClick={() => handleVote(duel.id, 'poet2')}
                      disabled={voted.has(`${duel.id}-poet1`) || voted.has(`${duel.id}-poet2`)}
                      variant="secondary"
                    >
                      Vote
                    </GlitchButton>
                  </div>
                </motion.div>
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(duel.round / duel.totalRounds) * 100}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
                <p className="text-sm text-gray-500 text-center mt-2">
                  Round {duel.round} of {duel.totalRounds}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="cyber-card mt-12"
        >
          <h2 className="text-2xl mb-6 text-cyan-400 flex items-center gap-2">
            <Trophy className="w-6 h-6" />
            Top Duelists
          </h2>
          <div className="space-y-4">
            {[
              { rank: 1, wallet: 'Verse...3TnK', wins: 12, streak: 5 },
              { rank: 2, wallet: 'SoLQ...8Kx2', wins: 9, streak: 3 },
              { rank: 3, wallet: 'Degen...M9Pz', wins: 8, streak: 2 },
            ].map((duelist) => (
              <div
                key={duelist.rank}
                className="flex items-center justify-between p-4 rounded-lg bg-purple-900/20 border border-purple-500/30 hover:border-cyan-500/50 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    duelist.rank === 1 ? 'bg-yellow-500/20 text-yellow-400' :
                    duelist.rank === 2 ? 'bg-gray-400/20 text-gray-400' :
                    'bg-orange-500/20 text-orange-400'
                  }`}>
                    #{duelist.rank}
                  </div>
                  <span>{duelist.wallet}</span>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div>
                    <span className="text-gray-400">Wins: </span>
                    <span className="text-cyan-400">{duelist.wins}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Streak: </span>
                    <span className="text-pink-400">{duelist.streak} 🔥</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
