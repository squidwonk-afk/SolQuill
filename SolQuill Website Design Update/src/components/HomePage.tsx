import { motion } from 'motion/react';
import { SolQuillLogo } from './SolQuillLogo';
import { GlitchButton } from './GlitchButton';
import { Page } from '../App';
import { Sparkles, Book, Wallet, Zap, Shield, Users, Gift } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: Page) => void;
  onConnectWallet: () => void;
  walletConnected: boolean;
}

export function HomePage({ onNavigate, onConnectWallet, walletConnected }: HomePageProps) {
  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Poetry',
      description: 'Generate unique poems with advanced AI tailored to your on-chain identity',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Shield,
      title: 'Blockchain Verified',
      description: 'Every poem is minted on Solana, ensuring authenticity and ownership',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Zap,
      title: 'Creative Add-Ons',
      description: 'Enhance your poems with archetypes, horoscopes, duels, and more',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Users,
      title: 'Community Scrapbook',
      description: 'Share and discover poems from the SolQuill community',
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Logo */}
          <motion.div
            className="flex justify-center mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
          >
            <SolQuillLogo size={120} animated />
          </motion.div>

          {/* Title */}
          <motion.h1
            className="glitch-text-large mb-6"
            data-text="SolQuill"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            SolQuill
          </motion.h1>

          {/* Tagline */}
          <motion.p
            className="text-2xl md:text-3xl text-cyan-400 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Your On-Chain Poetry Companion
          </motion.p>

          {/* Floating code symbols */}
          <div className="relative h-20 mb-12">
            {['⟨⟩', '{}', '0x', '#', '∞', '⌘'].map((symbol, i) => (
              <motion.span
                key={i}
                className="absolute text-2xl text-cyan-500/50"
                style={{
                  left: `${15 + i * 15}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              >
                {symbol}
              </motion.span>
            ))}
          </div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <GlitchButton onClick={() => onNavigate('create')} variant="primary">
              <Sparkles className="w-5 h-5" />
              Create Poem
            </GlitchButton>
            <GlitchButton onClick={() => onNavigate('scrapbook')} variant="secondary">
              <Book className="w-5 h-5" />
              View Scrapbook
            </GlitchButton>
            {!walletConnected && (
              <GlitchButton onClick={onConnectWallet} variant="accent">
                <Wallet className="w-5 h-5" />
                Connect Wallet
              </GlitchButton>
            )}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-1.5 bg-cyan-500 rounded-full mt-2"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl text-center mb-16 glitch-text"
            data-text="Features"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Features
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="cyber-card group"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl mb-2 text-cyan-400">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Poems Created', value: '12,847', icon: Book },
              { label: 'Active Poets', value: '3,421', icon: Users },
              { label: 'SOL Transacted', value: '847.6', icon: Zap },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center cyber-card"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-cyan-500" />
                <div className="text-4xl mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Neon Vault Banner */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto cyber-card bg-gradient-to-br from-pink-900/40 to-purple-900/40 border-2 border-pink-500/50 overflow-hidden relative"
        >
          {/* Animated background effect */}
          <motion.div
            className="absolute inset-0 opacity-20"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            style={{
              backgroundImage: 'linear-gradient(45deg, #ff00ff 25%, transparent 25%, transparent 75%, #ff00ff 75%, #ff00ff), linear-gradient(45deg, #ff00ff 25%, transparent 25%, transparent 75%, #ff00ff 75%, #ff00ff)',
              backgroundSize: '20px 20px',
              backgroundPosition: '0 0, 10px 10px',
            }}
          />

          <div className="relative z-10 text-center">
            <motion.div
              className="inline-block mb-4"
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Gift className="w-16 h-16 mx-auto text-pink-400" />
            </motion.div>
            <h2 className="text-3xl md:text-4xl mb-4">
              Win Your Share of 20% Revenue!
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              Enter the <span className="text-pink-400">Neon Vault</span> for a chance to win monthly prizes from the community pool
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <div className="text-center">
                <div className="text-3xl text-cyan-400 mb-1">25.17 SOL</div>
                <div className="text-sm text-gray-400">Current Prize Pool</div>
              </div>
              <div className="hidden sm:block text-3xl text-pink-400">•</div>
              <div className="text-center">
                <div className="text-3xl text-purple-400 mb-1">47 Entries</div>
                <div className="text-sm text-gray-400">This Month</div>
              </div>
              <div className="hidden sm:block text-3xl text-pink-400">•</div>
              <div className="text-center">
                <div className="text-3xl text-green-400 mb-1">14 Winners</div>
                <div className="text-sm text-gray-400">Will Be Selected</div>
              </div>
            </div>
            <GlitchButton onClick={() => onNavigate('giveback')} variant="secondary">
              <Gift className="w-5 h-5" />
              Enter Neon Vault
            </GlitchButton>
            <p className="text-xs text-gray-500 mt-4">
              Only 0.01 SOL to enter • Winners announced monthly
            </p>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center cyber-card bg-gradient-to-br from-purple-900/30 to-cyan-900/30"
        >
          <h2 className="text-3xl md:text-4xl mb-6">
            Ready to create your first on-chain poem?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join thousands of poets exploring the intersection of blockchain and creativity
          </p>
          <GlitchButton onClick={() => onNavigate('create')} variant="primary">
            <Sparkles className="w-5 h-5" />
            Start Creating
          </GlitchButton>
        </motion.div>
      </section>
    </div>
  );
}