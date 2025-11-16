import { Page } from '../App';
import { SolQuillLogo } from './SolQuillLogo';
import { GlitchButton } from './GlitchButton';
import { Menu, X, Wallet, LogOut, Shield } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  walletConnected: boolean;
  walletAddress: string;
  onConnectWallet: () => void;
  onDisconnectWallet: () => void;
  isAdmin: boolean;
}

export function Navigation({ 
  currentPage, 
  onNavigate, 
  walletConnected, 
  walletAddress,
  onConnectWallet,
  onDisconnectWallet,
  isAdmin
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { page: 'home' as Page, label: 'Home' },
    { page: 'create' as Page, label: 'Create Poem' },
    { page: 'addons' as Page, label: 'Add-Ons' },
    { page: 'scrapbook' as Page, label: 'Scrapbook' },
    { page: 'duel' as Page, label: 'Poetry Duel' },
    { page: 'giveback' as Page, label: 'Neon Vault' },
  ];

  const handleNavigate = (page: Page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-[#0a0a14]/80 border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavigate('home')}>
            <SolQuillLogo size={40} />
            <span className="ml-3 glitch-text" data-text="SolQuill">
              SolQuill
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavigate(item.page)}
                className={`nav-link ${currentPage === item.page ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
            
            {isAdmin && (
              <button
                onClick={() => handleNavigate('admin')}
                className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors"
              >
                <Shield className="w-4 h-4" />
                Admin
              </button>
            )}
          </div>

          {/* Wallet Section */}
          <div className="hidden md:flex items-center gap-4">
            {walletConnected ? (
              <>
                <button
                  onClick={() => handleNavigate('wallet')}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-900/30 border border-purple-500/50 hover:border-purple-400 transition-all"
                >
                  <Wallet className="w-4 h-4" />
                  <span className="text-sm">{walletAddress.slice(0, 4)}...{walletAddress.slice(-4)}</span>
                </button>
                <button
                  onClick={onDisconnectWallet}
                  className="p-2 rounded-lg hover:bg-red-900/30 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <GlitchButton onClick={onConnectWallet}>
                <Wallet className="w-4 h-4" />
                Connect Wallet
              </GlitchButton>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-cyan-900/30 transition-all"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-cyan-500/20 bg-[#0a0a14]/95 backdrop-blur-lg"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => handleNavigate(item.page)}
                  className={`block w-full text-left px-4 py-3 rounded-lg transition-all ${
                    currentPage === item.page
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'hover:bg-cyan-900/20'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              {isAdmin && (
                <button
                  onClick={() => handleNavigate('admin')}
                  className="flex items-center gap-2 w-full px-4 py-3 rounded-lg text-yellow-400 hover:bg-yellow-900/20"
                >
                  <Shield className="w-4 h-4" />
                  Admin Dashboard
                </button>
              )}

              <div className="pt-4 border-t border-cyan-500/20">
                {walletConnected ? (
                  <div className="space-y-2">
                    <button
                      onClick={() => handleNavigate('wallet')}
                      className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-purple-900/30 border border-purple-500/50"
                    >
                      <Wallet className="w-4 h-4" />
                      {walletAddress.slice(0, 4)}...{walletAddress.slice(-4)}
                    </button>
                    <button
                      onClick={onDisconnectWallet}
                      className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg hover:bg-red-900/30"
                    >
                      <LogOut className="w-4 h-4" />
                      Disconnect
                    </button>
                  </div>
                ) : (
                  <GlitchButton onClick={onConnectWallet} fullWidth>
                    <Wallet className="w-4 h-4" />
                    Connect Wallet
                  </GlitchButton>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}