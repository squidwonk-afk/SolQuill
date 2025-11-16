import { motion } from 'motion/react';
import { GlitchButton } from './GlitchButton';
import { Badge, GitBranch, Clock, Star, Heart, Repeat, Mic, Compass, Swords, ShoppingCart } from 'lucide-react';

const addOns = [
  { 
    id: 'archetype', 
    name: 'Chain Archetype Badge', 
    cost: 0.05, 
    icon: Badge,
    description: 'Discover your on-chain personality based on your transaction patterns and wallet behavior.',
    features: ['Unique archetype classification', 'NFT badge', 'Shareable results']
  },
  { 
    id: 'multi-perspective', 
    name: 'Multi-Perspective (Parallel Paths)', 
    cost: 0.08, 
    icon: GitBranch,
    description: 'Experience your poem from multiple narrative viewpoints and parallel realities.',
    features: ['3 different perspectives', 'Alternative endings', 'Deeper storytelling']
  },
  { 
    id: 'timeline', 
    name: 'Timeline Poem', 
    cost: 0.06, 
    icon: Clock,
    description: 'Chronicle your entire blockchain journey from first transaction to present.',
    features: ['Historical analysis', 'Milestone highlights', 'Journey visualization']
  },
  { 
    id: 'horoscope', 
    name: 'Chain Horoscope', 
    cost: 0.04, 
    icon: Star,
    description: 'Get cosmic predictions for your wallet based on blockchain astrology.',
    features: ['Weekly predictions', 'Token compatibility', 'Lucky transaction times']
  },
  { 
    id: 'compatibility', 
    name: 'Wallet Compatibility Checker', 
    cost: 0.05, 
    icon: Heart,
    description: 'Check the synergy between your wallet and another for collaborations or friendships.',
    features: ['Compatibility score', 'Synergy analysis', 'Partnership insights']
  },
  { 
    id: 'remix', 
    name: 'Poem Remix', 
    cost: 0.07, 
    icon: Repeat,
    description: 'Regenerate your poem with creative variations while maintaining the core theme.',
    features: ['5 remix variations', 'Style blending', 'A/B comparison']
  },
  { 
    id: 'audio', 
    name: 'Audio Performance', 
    cost: 0.10, 
    icon: Mic,
    description: 'Transform your poem into spoken word with AI-powered voice narration.',
    features: ['Multiple voice options', 'Background music', 'Downloadable MP3']
  },
  { 
    id: 'totem', 
    name: 'Chain Totem', 
    cost: 0.05, 
    icon: Compass,
    description: 'Discover your spirit animal based on your on-chain activity patterns.',
    features: ['Custom totem art', 'Meaning explanation', 'NFT collectible']
  },
  { 
    id: 'duel', 
    name: 'Poetry Duel', 
    cost: 0.12, 
    icon: Swords,
    description: 'Challenge another wallet to a poetic battle with community voting.',
    features: ['1v1 battles', 'Community voting', 'Winner rewards']
  },
];

export function AddOnsPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl mb-4 glitch-text" data-text="Add-Ons Marketplace">
            Add-Ons Marketplace
          </h1>
          <p className="text-xl text-gray-400">
            Enhance your poems with powerful creative tools and features
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {addOns.map((addOn, index) => (
            <motion.div
              key={addOn.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="cyber-card group hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition-all"
            >
              {/* Icon & Title */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <addOn.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-2xl text-cyan-400">{addOn.cost}</div>
                  <div className="text-xs text-gray-400">SOL</div>
                </div>
              </div>

              {/* Name */}
              <h3 className="text-xl mb-3 text-cyan-300">{addOn.name}</h3>

              {/* Description */}
              <p className="text-sm text-gray-400 mb-4">
                {addOn.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {addOn.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <GlitchButton variant="primary" fullWidth>
                <ShoppingCart className="w-4 h-4" />
                Add to Poem
              </GlitchButton>
            </motion.div>
          ))}
        </div>

        {/* Bundle Offers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <h2 className="text-3xl text-center mb-8 text-cyan-400">Bundle Deals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="cyber-card bg-gradient-to-br from-purple-900/40 to-pink-900/40 border-2 border-pink-500/50">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl">Creator Pack</h3>
                <div>
                  <div className="line-through text-gray-500 text-sm">0.35 SOL</div>
                  <div className="text-2xl text-pink-400">0.25 SOL</div>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Archetype Badge + Timeline Poem + Audio Performance
              </p>
              <GlitchButton variant="secondary" fullWidth>
                Buy Bundle (Save 30%)
              </GlitchButton>
            </div>

            <div className="cyber-card bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border-2 border-cyan-500/50">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl">Ultimate Pack</h3>
                <div>
                  <div className="line-through text-gray-500 text-sm">0.62 SOL</div>
                  <div className="text-2xl text-cyan-400">0.45 SOL</div>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                All 9 add-ons at an incredible discount
              </p>
              <GlitchButton variant="primary" fullWidth>
                Buy Ultimate Bundle (Save 27%)
              </GlitchButton>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
