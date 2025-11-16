import { motion } from 'motion/react';
import { Wallet, ArrowDownLeft, ArrowUpRight, Clock, CheckCircle, XCircle, Copy } from 'lucide-react';
import { GlitchButton } from './GlitchButton';
import { useState } from 'react';

interface WalletPageProps {
  walletAddress: string;
  walletConnected: boolean;
}

interface Transaction {
  id: string;
  type: 'poem' | 'addon' | 'duel';
  description: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  timestamp: string;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'poem',
    description: 'Tech Mystic Poem Created',
    amount: 0.1,
    status: 'completed',
    timestamp: '2025-11-16 14:32',
  },
  {
    id: '2',
    type: 'addon',
    description: 'Audio Performance Add-on',
    amount: 0.1,
    status: 'completed',
    timestamp: '2025-11-16 14:33',
  },
  {
    id: '3',
    type: 'poem',
    description: 'Soul Deep Poem Created',
    amount: 0.1,
    status: 'completed',
    timestamp: '2025-11-15 09:12',
  },
  {
    id: '4',
    type: 'duel',
    description: 'Poetry Duel Entry',
    amount: 0.12,
    status: 'pending',
    timestamp: '2025-11-14 18:45',
  },
  {
    id: '5',
    type: 'addon',
    description: 'Chain Archetype Badge',
    amount: 0.05,
    status: 'completed',
    timestamp: '2025-11-13 11:20',
  },
];

export function WalletPage({ walletAddress, walletConnected }: WalletPageProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const mockBalance = 2.347;
  const totalSpent = mockTransactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  if (!walletConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="cyber-card text-center max-w-md"
        >
          <Wallet className="w-16 h-16 mx-auto mb-4 text-cyan-400" />
          <h2 className="text-2xl mb-4">No Wallet Connected</h2>
          <p className="text-gray-400 mb-6">
            Connect your wallet to view transaction history and manage your account
          </p>
          <GlitchButton variant="primary" fullWidth>
            <Wallet className="w-5 h-5" />
            Connect Wallet
          </GlitchButton>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl mb-4 glitch-text" data-text="My Wallet">
            My Wallet
          </h1>
          <p className="text-xl text-gray-400">
            Manage your SolQuill transactions and balance
          </p>
        </motion.div>

        {/* Wallet Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Balance Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-2 border-cyan-500/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">SOL Balance</p>
                <p className="text-3xl text-cyan-400">{mockBalance.toFixed(3)}</p>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              ≈ ${(mockBalance * 95.42).toFixed(2)} USD
            </div>
          </motion.div>

          {/* Total Spent Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="cyber-card bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-2 border-purple-500/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <ArrowUpRight className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Total Spent</p>
                <p className="text-3xl text-purple-400">{totalSpent.toFixed(3)}</p>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              On {mockTransactions.filter(t => t.status === 'completed').length} transactions
            </div>
          </motion.div>

          {/* Poems Created Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="cyber-card bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-2 border-green-500/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Poems Created</p>
                <p className="text-3xl text-green-400">
                  {mockTransactions.filter(t => t.type === 'poem' && t.status === 'completed').length}
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {mockTransactions.filter(t => t.type === 'addon' && t.status === 'completed').length} add-ons purchased
            </div>
          </motion.div>
        </div>

        {/* Wallet Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="cyber-card mb-8"
        >
          <p className="text-sm text-gray-400 mb-2">Wallet Address</p>
          <div className="flex items-center gap-4">
            <code className="flex-1 p-4 rounded-lg bg-black/30 border border-cyan-500/30 text-cyan-400">
              {walletAddress}
            </code>
            <GlitchButton onClick={copyAddress} variant="primary">
              <Copy className="w-4 h-4" />
              {copiedAddress ? 'Copied!' : 'Copy'}
            </GlitchButton>
          </div>
        </motion.div>

        {/* Transaction History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="cyber-card"
        >
          <h2 className="text-2xl mb-6 text-cyan-400 flex items-center gap-2">
            <Clock className="w-6 h-6" />
            Transaction History
          </h2>

          <div className="space-y-3">
            {mockTransactions.map((tx, index) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="p-4 rounded-lg bg-purple-900/20 border border-purple-500/30 hover:border-cyan-500/50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Status Icon */}
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      tx.status === 'completed' ? 'bg-green-500/20' :
                      tx.status === 'pending' ? 'bg-yellow-500/20' :
                      'bg-red-500/20'
                    }`}>
                      {tx.status === 'completed' && <CheckCircle className="w-5 h-5 text-green-400" />}
                      {tx.status === 'pending' && <Clock className="w-5 h-5 text-yellow-400" />}
                      {tx.status === 'failed' && <XCircle className="w-5 h-5 text-red-400" />}
                    </div>

                    {/* Description */}
                    <div>
                      <p className="mb-1">{tx.description}</p>
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <span>{tx.timestamp}</span>
                        <span className={`px-2 py-0.5 rounded text-xs ${
                          tx.type === 'poem' ? 'bg-cyan-900/50 text-cyan-400' :
                          tx.type === 'addon' ? 'bg-purple-900/50 text-purple-400' :
                          'bg-pink-900/50 text-pink-400'
                        }`}>
                          {tx.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-xl">
                      <ArrowUpRight className="w-4 h-4 text-red-400" />
                      <span className="text-red-400">-{tx.amount.toFixed(3)}</span>
                    </div>
                    <div className="text-xs text-gray-500">SOL</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-6">
            <button className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm">
              View All Transactions →
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
