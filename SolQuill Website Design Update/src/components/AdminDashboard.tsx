import { motion } from 'motion/react';
import { GlitchButton } from './GlitchButton';
import { Shield, DollarSign, TrendingUp, Users, FileText, Activity, Download } from 'lucide-react';
import { useState } from 'react';

export function AdminDashboard() {
  const [withdrawing, setWithdrawing] = useState(false);

  const stats = {
    totalRevenue: 125.847,
    totalPoems: 847,
    activeUsers: 342,
    pendingTransactions: 12,
    averagePrice: 0.148,
    totalDuels: 56,
  };

  const recentTransactions = [
    { id: '1', user: 'SoLQ...8Kx2', type: 'Poem + Audio', amount: 0.2, time: '5 mins ago' },
    { id: '2', user: 'Poet...Qr7L', type: 'Soul Deep Poem', amount: 0.1, time: '12 mins ago' },
    { id: '3', user: 'Degen...M9Pz', type: 'Poetry Duel', amount: 0.12, time: '23 mins ago' },
    { id: '4', user: 'Verse...3TnK', type: 'Ultimate Bundle', amount: 0.45, time: '1 hour ago' },
    { id: '5', user: 'Chain...5Bx9', type: 'Archetype Badge', amount: 0.05, time: '2 hours ago' },
  ];

  const handleWithdraw = () => {
    setWithdrawing(true);
    setTimeout(() => {
      setWithdrawing(false);
      alert(`Withdrawn ${stats.totalRevenue.toFixed(3)} SOL to admin wallet`);
    }, 2000);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl mb-4 glitch-text flex items-center gap-4" data-text="Admin Dashboard">
                <Shield className="w-12 h-12 text-yellow-400" />
                Admin Dashboard
              </h1>
              <p className="text-xl text-gray-400">
                Manage SolQuill platform and monitor activity
              </p>
            </div>
            <div className="hidden md:block">
              <div className="px-4 py-2 rounded-lg bg-yellow-500/20 border border-yellow-500/50 text-yellow-400">
                Admin Access
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-2 border-green-500/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Total Revenue</p>
            <p className="text-3xl text-green-400">{stats.totalRevenue.toFixed(3)} SOL</p>
            <p className="text-xs text-gray-500 mt-2">
              ≈ ${(stats.totalRevenue * 95.42).toFixed(2)} USD
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="cyber-card bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-2 border-cyan-500/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <FileText className="w-6 h-6 text-cyan-400" />
              </div>
              <Activity className="w-5 h-5 text-cyan-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Total Poems</p>
            <p className="text-3xl text-cyan-400">{stats.totalPoems}</p>
            <p className="text-xs text-gray-500 mt-2">
              Avg. {stats.averagePrice.toFixed(3)} SOL per poem
            </p>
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
              <Activity className="w-5 h-5 text-purple-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Active Users</p>
            <p className="text-3xl text-purple-400">{stats.activeUsers}</p>
            <p className="text-xs text-gray-500 mt-2">
              {stats.totalDuels} active poetry duels
            </p>
          </motion.div>
        </div>

        {/* Withdraw Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="cyber-card mb-8 bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-2 border-yellow-500/50"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h2 className="text-2xl mb-2 flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-yellow-400" />
                Withdraw Funds
              </h2>
              <p className="text-gray-400">
                Withdraw accumulated platform revenue to admin wallet
              </p>
              <p className="text-sm text-yellow-500 mt-2">
                Available: {stats.totalRevenue.toFixed(3)} SOL
              </p>
            </div>
            <div className="text-center">
              <GlitchButton 
                variant="accent" 
                onClick={handleWithdraw}
                disabled={withdrawing}
              >
                {withdrawing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Download className="w-5 h-5" />
                    </motion.div>
                    Withdrawing...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    Withdraw All
                  </>
                )}
              </GlitchButton>
            </div>
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="cyber-card"
        >
          <h2 className="text-2xl mb-6 text-cyan-400">Recent Transactions</h2>
          <div className="space-y-3">
            {recentTransactions.map((tx, index) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + index * 0.05 }}
                className="p-4 rounded-lg bg-purple-900/20 border border-purple-500/30 hover:border-cyan-500/50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="mb-1">{tx.type}</p>
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <span>{tx.user}</span>
                        <span>•</span>
                        <span>{tx.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl text-green-400">+{tx.amount.toFixed(3)}</div>
                    <div className="text-xs text-gray-500">SOL</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Featured Poems Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="cyber-card mt-8"
        >
          <h2 className="text-2xl mb-6 text-cyan-400">Manage Featured Poems</h2>
          <p className="text-gray-400 mb-4">
            Select poems to feature on the homepage and scrapbook
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="p-4 rounded-lg bg-purple-900/20 border border-purple-500/30 flex items-center justify-between"
              >
                <div>
                  <p className="mb-1">Featured Slot #{i}</p>
                  <p className="text-sm text-gray-500">Empty</p>
                </div>
                <GlitchButton variant="secondary">
                  Select Poem
                </GlitchButton>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
