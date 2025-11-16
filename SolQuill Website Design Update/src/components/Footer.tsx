import { motion } from 'motion/react';
import { Page } from '../App';
import { SolQuillLogo } from './SolQuillLogo';
import { GlitchButton } from './GlitchButton';
import { Send, Twitter, Github, MessageCircle, Mail } from 'lucide-react';
import { useState } from 'react';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="relative z-10 mt-20 border-t border-cyan-500/20 bg-[#0a0a14]/90 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <SolQuillLogo size={40} animated={false} />
              <span className="text-xl">SolQuill</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Your On-Chain Poetry Companion. Create, share, and discover unique poems on the Solana blockchain.
            </p>
            <div className="flex gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-purple-900/30 border border-purple-500/30 hover:border-cyan-500 flex items-center justify-center transition-all hover:scale-110"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-purple-900/30 border border-purple-500/30 hover:border-cyan-500 flex items-center justify-center transition-all hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-purple-900/30 border border-purple-500/30 hover:border-cyan-500 flex items-center justify-center transition-all hover:scale-110"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-cyan-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('create')}
                  className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Create Poem
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('addons')}
                  className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Add-Ons
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('scrapbook')}
                  className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Scrapbook
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('duel')}
                  className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Poetry Duels
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('giveback')}
                  className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Neon Vault
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-cyan-400">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-cyan-400">Stay Updated</h3>
            <p className="text-sm text-gray-400 mb-4">
              Get the latest updates and new features delivered to your inbox
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 rounded-lg bg-purple-900/20 border border-purple-500/30 focus:border-cyan-500 focus:outline-none text-sm"
                  disabled={subscribed}
                />
                {subscribed && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <Send className="w-4 h-4 text-white" />
                    </div>
                  </motion.div>
                )}
              </div>
              <GlitchButton
                variant="primary"
                fullWidth
                disabled={subscribed}
              >
                {subscribed ? (
                  <>
                    <Mail className="w-4 h-4" />
                    Subscribed!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Subscribe
                  </>
                )}
              </GlitchButton>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-500/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2025 SolQuill. All rights reserved. Built on Solana.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <a href="https://t.me/solquillbot" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Telegram Bot
              </a>
              <span>•</span>
              <span className="px-3 py-1 rounded bg-purple-500/20 text-purple-300">
                Powered by AI
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Glitch effect overlay */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
        animate={{
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </footer>
  );
}