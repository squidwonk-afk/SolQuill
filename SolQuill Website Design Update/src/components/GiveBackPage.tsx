import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlitchButton } from './GlitchButton';
import { Gift, Shield, Users, TrendingUp, Calendar, Trophy, AlertCircle, Check, Zap } from 'lucide-react';

interface Entry {
  wallet: string;
  timestamp: string;
  ip: string;
}

interface Winner {
  wallet: string;
  amount: number;
  month: string;
}

export function GiveBackPage() {
  const [walletInput, setWalletInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [userIP, setUserIP] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');

  // Mock data
  const monthlyRevenue = 125.847; // Total SOL revenue
  const prizePool = monthlyRevenue * 0.2; // 20% goes back
  const entryFee = 0.01; // $0.10 equivalent in SOL (mock rate: $10/SOL)
  const currentEntries = 47; // Mock current entries
  
  // Calculate winners based on entries
  const calculateWinners = (entries: number) => {
    if (entries <= 15) return Math.floor(entries * 0.3);
    if (entries <= 75) return Math.floor(entries * 0.3);
    return Math.floor(entries * 0.25);
  };
  
  const winnersCount = calculateWinners(currentEntries);
  const prizePerWinner = winnersCount > 0 ? prizePool / winnersCount : 0;

  // Mock previous winners
  const previousWinners: Winner[] = [
    { wallet: 'SoLQ...8Kx2', amount: 1.247, month: 'October 2025' },
    { wallet: 'Poet...Qr7L', amount: 1.247, month: 'October 2025' },
    { wallet: 'Degen...M9Pz', amount: 1.247, month: 'October 2025' },
    { wallet: 'Verse...3TnK', amount: 1.247, month: 'October 2025' },
    { wallet: 'Chain...5Bx9', amount: 1.247, month: 'October 2025' },
  ];

  // Calculate time until next distribution
  const getNextDistribution = () => {
    const now = new Date();
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const diff = nextMonth.getTime() - now.getTime();
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return { days, hours, minutes };
  };

  const [timeLeft, setTimeLeft] = useState(getNextDistribution());

  useEffect(() => {
    // Simulate IP detection
    const mockIP = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    setUserIP(mockIP);
    
    // Check if user already entered (stored in localStorage)
    const storedEntry = localStorage.getItem('neonVaultEntry');
    if (storedEntry) {
      const entry = JSON.parse(storedEntry);
      if (entry.ip === mockIP) {
        setHasEntered(true);
        setWalletInput(entry.wallet);
      }
    }

    // Update countdown every minute
    const timer = setInterval(() => {
      setTimeLeft(getNextDistribution());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const validateWallet = (wallet: string): boolean => {
    // Basic Solana wallet validation
    if (wallet.length < 32 || wallet.length > 44) {
      setError('Invalid wallet address length');
      return false;
    }
    
    // Check for valid base58 characters
    const base58Regex = /^[1-9A-HJ-NP-Za-km-z]+$/;
    if (!base58Regex.test(wallet)) {
      setError('Invalid wallet address format');
      return false;
    }

    // Check if wallet already used (anti-cheat)
    const usedWallets = JSON.parse(localStorage.getItem('usedWallets') || '[]');
    if (usedWallets.includes(wallet)) {
      setError('This wallet has already been submitted');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (hasEntered) {
      setError('You have already entered from this IP address');
      return;
    }

    if (!validateWallet(walletInput)) {
      return;
    }

    setIsSubmitting(true);

    // Simulate blockchain transaction delay
    setTimeout(() => {
      // Store entry
      const entry: Entry = {
        wallet: walletInput,
        timestamp: new Date().toISOString(),
        ip: userIP,
      };

      localStorage.setItem('neonVaultEntry', JSON.stringify(entry));
      
      // Add to used wallets
      const usedWallets = JSON.parse(localStorage.getItem('usedWallets') || '[]');
      usedWallets.push(walletInput);
      localStorage.setItem('usedWallets', JSON.stringify(usedWallets));

      setIsSubmitting(false);
      setHasEntered(true);
      setShowSuccess(true);

      setTimeout(() => setShowSuccess(false), 5000);
    }, 2000);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-block mb-6"
            animate={{
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Gift className="w-20 h-20 mx-auto text-cyan-400" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl mb-4 glitch-text" data-text="Neon Vault">
            Neon Vault
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            20% of all platform revenue returns to the community. Enter for a chance to win your share of the monthly prize pool.
          </p>
        </motion.div>

        {/* Prize Pool Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-2 border-cyan-500/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-cyan-400" />
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-cyan-400"
              >
                <Zap className="w-6 h-6" />
              </motion.div>
            </div>
            <p className="text-sm text-gray-400 mb-1">Current Prize Pool</p>
            <p className="text-4xl text-cyan-400">{prizePool.toFixed(3)}</p>
            <p className="text-xs text-gray-500 mt-2">SOL (20% of revenue)</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="cyber-card bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-2 border-purple-500/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <Trophy className="w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Total Entries</p>
            <p className="text-4xl text-purple-400">{currentEntries}</p>
            <p className="text-xs text-gray-500 mt-2">{winnersCount} winners will be selected</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="cyber-card bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-2 border-green-500/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Gift className="w-6 h-6 text-green-400" />
              </div>
              <Trophy className="w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Prize Per Winner</p>
            <p className="text-4xl text-green-400">{prizePerWinner.toFixed(3)}</p>
            <p className="text-xs text-gray-500 mt-2">SOL (if you win)</p>
          </motion.div>
        </div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="cyber-card mb-12 text-center bg-gradient-to-br from-pink-900/30 to-purple-900/30 border-2 border-pink-500/50"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Calendar className="w-6 h-6 text-pink-400" />
            <h2 className="text-2xl">Next Distribution</h2>
          </div>
          <div className="flex justify-center gap-6 mb-4">
            <div className="text-center">
              <div className="text-5xl text-cyan-400 mb-2">{timeLeft.days}</div>
              <div className="text-sm text-gray-400">Days</div>
            </div>
            <div className="text-5xl text-cyan-400">:</div>
            <div className="text-center">
              <div className="text-5xl text-purple-400 mb-2">{timeLeft.hours}</div>
              <div className="text-sm text-gray-400">Hours</div>
            </div>
            <div className="text-5xl text-purple-400">:</div>
            <div className="text-center">
              <div className="text-5xl text-pink-400 mb-2">{timeLeft.minutes}</div>
              <div className="text-sm text-gray-400">Minutes</div>
            </div>
          </div>
          <p className="text-gray-400">Winners announced: December 1, 2025</p>
        </motion.div>

        {/* Entry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="cyber-card"
            >
              <h2 className="text-2xl mb-6 text-cyan-400 flex items-center gap-2">
                <Shield className="w-6 h-6" />
                Enter the Vault
              </h2>

              {hasEntered ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-6 rounded-lg bg-green-900/20 border border-green-500/50 text-center"
                >
                  <Check className="w-16 h-16 mx-auto mb-4 text-green-400" />
                  <h3 className="text-2xl mb-2 text-green-400">You're In!</h3>
                  <p className="text-gray-400 mb-4">
                    Your wallet has been successfully entered into this month's Neon Vault
                  </p>
                  <div className="p-4 rounded-lg bg-black/30 border border-cyan-500/30">
                    <p className="text-sm text-gray-400 mb-1">Your Wallet</p>
                    <p className="font-mono text-cyan-400 break-all">{walletInput}</p>
                  </div>
                  <p className="text-sm text-gray-500 mt-4">
                    Winners will be announced on December 1, 2025
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Your Solana Wallet Address
                    </label>
                    <input
                      type="text"
                      value={walletInput}
                      onChange={(e) => setWalletInput(e.target.value)}
                      placeholder="Enter your Solana wallet address"
                      className="w-full px-4 py-3 rounded-lg bg-purple-900/20 border border-purple-500/30 focus:border-cyan-500 focus:outline-none font-mono text-sm"
                      disabled={isSubmitting}
                    />
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 rounded-lg bg-red-900/20 border border-red-500/50 flex items-start gap-3"
                      >
                        <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-red-400">{error}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="p-4 rounded-lg bg-cyan-900/20 border border-cyan-500/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400">Entry Fee</span>
                      <span className="text-xl text-cyan-400">{entryFee.toFixed(3)} SOL</span>
                    </div>
                    <p className="text-xs text-gray-500">≈ $0.10 USD</p>
                  </div>

                  <GlitchButton
                    variant="primary"
                    fullWidth
                    disabled={isSubmitting || !walletInput}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Zap className="w-5 h-5" />
                        </motion.div>
                        Processing Entry...
                      </>
                    ) : (
                      <>
                        <Gift className="w-5 h-5" />
                        Enter Neon Vault
                      </>
                    )}
                  </GlitchButton>

                  <p className="text-xs text-gray-500 text-center">
                    By entering, you agree to the fair distribution terms. One entry per IP address.
                  </p>
                </form>
              )}
            </motion.div>
          </div>

          {/* Anti-Cheat & Rules */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="cyber-card bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-2 border-yellow-500/50"
            >
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6 text-yellow-400" />
                <h3 className="text-xl text-yellow-400">Anti-Cheat Protection</h3>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2" />
                  <span className="text-gray-300">IP address tracking and verification</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2" />
                  <span className="text-gray-300">One unique wallet per entry</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2" />
                  <span className="text-gray-300">Blockchain verification of entry fee</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2" />
                  <span className="text-gray-300">Duplicate wallet detection</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2" />
                  <span className="text-gray-300">Automated fraud prevention</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="cyber-card"
            >
              <h3 className="text-xl mb-4 text-cyan-400">Distribution Rules</h3>
              <div className="space-y-3 text-sm">
                <div className="p-3 rounded-lg bg-purple-900/20 border border-purple-500/30">
                  <p className="text-gray-400 mb-1">10-15 entries</p>
                  <p className="text-cyan-400">30% become winners</p>
                </div>
                <div className="p-3 rounded-lg bg-purple-900/20 border border-purple-500/30">
                  <p className="text-gray-400 mb-1">16-75 entries</p>
                  <p className="text-cyan-400">30% become winners</p>
                </div>
                <div className="p-3 rounded-lg bg-purple-900/20 border border-purple-500/30">
                  <p className="text-gray-400 mb-1">76+ entries</p>
                  <p className="text-cyan-400">25% become winners</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                All winners receive an equal share of the prize pool
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="cyber-card"
            >
              <h3 className="text-xl mb-4 text-cyan-400">Your Status</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">IP Address</span>
                  <span className="text-cyan-400 font-mono text-xs">{userIP}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Entry Status</span>
                  <span className={hasEntered ? 'text-green-400' : 'text-gray-500'}>
                    {hasEntered ? 'Entered ✓' : 'Not Entered'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Win Chance</span>
                  <span className="text-purple-400">
                    {hasEntered ? `~${((winnersCount / currentEntries) * 100).toFixed(1)}%` : '0%'}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Previous Winners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="cyber-card"
        >
          <h2 className="text-2xl mb-6 text-cyan-400 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            Previous Winners
          </h2>
          <div className="space-y-3">
            {previousWinners.map((winner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.05 }}
                className="p-4 rounded-lg bg-purple-900/20 border border-purple-500/30 hover:border-cyan-500/50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-mono text-cyan-400">{winner.wallet}</p>
                      <p className="text-sm text-gray-500">{winner.month}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl text-green-400">+{winner.amount.toFixed(3)}</p>
                    <p className="text-xs text-gray-500">SOL</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Success Modal */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowSuccess(false)}
            >
              <motion.div
                initial={{ scale: 0.8, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 20 }}
                className="cyber-card max-w-md w-full bg-gradient-to-br from-green-900/50 to-cyan-900/50 border-2 border-green-500"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 0.5 }}
                  className="text-center mb-4"
                >
                  <Check className="w-20 h-20 mx-auto text-green-400" />
                </motion.div>
                <h3 className="text-3xl text-center mb-4 text-green-400">Entry Confirmed!</h3>
                <p className="text-center text-gray-300 mb-6">
                  You've successfully entered the Neon Vault. Good luck, and may the blockchain be in your favor!
                </p>
                <GlitchButton onClick={() => setShowSuccess(false)} variant="accent" fullWidth>
                  Close
                </GlitchButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
