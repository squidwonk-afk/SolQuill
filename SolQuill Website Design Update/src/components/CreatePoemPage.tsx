import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlitchButton } from './GlitchButton';
import { Sparkles, Wallet, Plus, X, Check } from 'lucide-react';

interface CreatePoemPageProps {
  walletConnected: boolean;
  onConnectWallet: () => void;
}

const styles = [
  { id: 'tech-mystic', name: 'Tech Mystic', description: 'Nerdy and cryptic', emoji: '🔮' },
  { id: 'soul-deep', name: 'Soul Deep', description: 'Profound and meaningful', emoji: '💫' },
  { id: 'funny', name: 'Funny', description: 'Witty and humorous', emoji: '😄' },
  { id: 'raw-real', name: 'Raw & Real', description: 'Authentic and unfiltered', emoji: '🔥' },
];

const addOns = [
  { id: 'archetype', name: 'Chain Archetype Badge', cost: 0.05, description: 'Discover your on-chain personality' },
  { id: 'multi-perspective', name: 'Multi-Perspective', cost: 0.08, description: 'Parallel narrative paths' },
  { id: 'timeline', name: 'Timeline Poem', cost: 0.06, description: 'Chronicle your blockchain journey' },
  { id: 'horoscope', name: 'Chain Horoscope', cost: 0.04, description: 'Cosmic blockchain predictions' },
  { id: 'compatibility', name: 'Wallet Compatibility', cost: 0.05, description: 'Check wallet synergy' },
  { id: 'remix', name: 'Poem Remix', cost: 0.07, description: 'Regenerate with variations' },
  { id: 'audio', name: 'Audio Performance', cost: 0.10, description: 'TTS narration of your poem' },
  { id: 'totem', name: 'Chain Totem', cost: 0.05, description: 'Spirit animal based on activity' },
  { id: 'duel', name: 'Poetry Duel', cost: 0.12, description: 'Challenge another wallet' },
];

export function CreatePoemPage({ walletConnected, onConnectWallet }: CreatePoemPageProps) {
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [generatedPoem, setGeneratedPoem] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const baseCost = 0.1;
  const addOnsCost = selectedAddOns.reduce((total, id) => {
    const addOn = addOns.find(a => a.id === id);
    return total + (addOn?.cost || 0);
  }, 0);
  const totalCost = baseCost + addOnsCost;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const generatePoem = async () => {
    if (!selectedStyle) return;
    
    setIsGenerating(true);
    
    // Simulate poem generation
    setTimeout(() => {
      const poems = {
        'tech-mystic': `In binary dreams we trace the chain,
Where cryptic keys unlock the rain.
Through blocks of time, our stories flow,
In neon codes, our spirits glow.`,
        'soul-deep': `Your wallet speaks of journeys taken,
Of trust once lost, now reawaken.
Each transaction tells a tale,
Of courage when systems fail.`,
        'funny': `Your NFTs are quite a sight,
You bought them all at crypto height.
But now you hold with diamond hands,
The rarest jpegs in all the lands! 😂`,
        'raw-real': `No sugar-coating, just the truth,
Your wallet's seen both age and youth.
From highs to lows, you've stayed the course,
A testament to crypto force.`,
      };
      
      setGeneratedPoem(poems[selectedStyle as keyof typeof poems] || poems['tech-mystic']);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl mb-4 glitch-text" data-text="Create Your Poem">
            Create Your Poem
          </h1>
          <p className="text-xl text-gray-400">
            Choose your style and add-ons to craft a unique on-chain masterpiece
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Configuration Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Style Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="cyber-card"
            >
              <h2 className="text-2xl mb-6 text-cyan-400">Select Poem Style</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {styles.map((style) => (
                  <motion.button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`p-6 rounded-lg border-2 transition-all text-left ${
                      selectedStyle === style.id
                        ? 'border-cyan-500 bg-cyan-500/10 shadow-[0_0_20px_rgba(0,255,255,0.3)]'
                        : 'border-purple-500/30 hover:border-purple-500/50 bg-purple-900/10'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{style.emoji}</span>
                      {selectedStyle === style.id && (
                        <Check className="w-5 h-5 text-cyan-400" />
                      )}
                    </div>
                    <h3 className="mb-1">{style.name}</h3>
                    <p className="text-sm text-gray-400">{style.description}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Add-Ons Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="cyber-card"
            >
              <h2 className="text-2xl mb-6 text-cyan-400">Add-Ons</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addOns.map((addOn) => (
                  <motion.button
                    key={addOn.id}
                    onClick={() => toggleAddOn(addOn.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      selectedAddOns.includes(addOn.id)
                        ? 'border-green-500 bg-green-500/10'
                        : 'border-purple-500/30 hover:border-purple-500/50 bg-purple-900/10'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-cyan-400">{addOn.cost} SOL</span>
                      {selectedAddOns.includes(addOn.id) ? (
                        <X className="w-4 h-4 text-green-400" />
                      ) : (
                        <Plus className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                    <h3 className="text-sm mb-1">{addOn.name}</h3>
                    <p className="text-xs text-gray-400">{addOn.description}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Summary & Preview Section */}
          <div className="lg:col-span-1 space-y-6">
            {/* Cost Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="cyber-card sticky top-24"
            >
              <h2 className="text-2xl mb-6 text-cyan-400">Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Base Poem</span>
                  <span>{baseCost} SOL</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Add-ons ({selectedAddOns.length})</span>
                  <span>{addOnsCost.toFixed(3)} SOL</span>
                </div>
                <div className="border-t border-cyan-500/30 pt-3 flex justify-between">
                  <span>Total Cost</span>
                  <span className="text-2xl text-cyan-400">{totalCost.toFixed(3)} SOL</span>
                </div>
              </div>

              {walletConnected ? (
                <GlitchButton
                  onClick={generatePoem}
                  disabled={!selectedStyle || isGenerating}
                  fullWidth
                  variant="primary"
                >
                  {isGenerating ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Sparkles className="w-5 h-5" />
                      </motion.div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Poem
                    </>
                  )}
                </GlitchButton>
              ) : (
                <GlitchButton onClick={onConnectWallet} fullWidth variant="accent">
                  <Wallet className="w-5 h-5" />
                  Connect Wallet
                </GlitchButton>
              )}

              {selectedStyle && (
                <div className="mt-4 p-4 rounded-lg bg-purple-900/20 border border-purple-500/30">
                  <p className="text-xs text-gray-400">
                    Selected: <span className="text-cyan-400">{styles.find(s => s.id === selectedStyle)?.name}</span>
                  </p>
                </div>
              )}
            </motion.div>

            {/* Poem Preview */}
            <AnimatePresence>
              {generatedPoem && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  className="cyber-card bg-gradient-to-br from-purple-900/30 to-cyan-900/30"
                >
                  <h3 className="text-xl mb-4 text-cyan-400">Your Poem</h3>
                  <div className="p-6 rounded-lg bg-black/30 border border-cyan-500/30 font-mono text-sm leading-relaxed">
                    {generatedPoem.split('\n').map((line, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="mb-2"
                      >
                        {line}
                      </motion.p>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <GlitchButton onClick={generatePoem} variant="secondary" className="flex-1">
                      Regenerate
                    </GlitchButton>
                    <GlitchButton onClick={() => {}} variant="accent" className="flex-1">
                      Mint Poem
                    </GlitchButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
