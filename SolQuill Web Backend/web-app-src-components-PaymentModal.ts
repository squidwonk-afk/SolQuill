import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { PublicKey, Transaction, SystemProgram } from '@solana/web3.js';
import { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { api } from '../utils/api';
import { GlitchText } from './GlitchText';

export function PaymentModal({ onClose }: { onClose: () => void }) {
  const { publicKey, signTransaction } = useWallet();
  const { connection } = useConnection();
  const state = useAppState();
  const [isPaying, setIsPaying] = useState(false);

  const handlePay = async () => {
    if (!publicKey || !signTransaction || !state.paymentMemo) return;

    setIsPaying(true);
    try {
      // Create transaction
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: new PublicKey(state.expectedSolAmount!),
          lamports: parseFloat(state.expectedSolAmount!) * 1e9,
        })
      );

      // Add memo (requires memo program - simplified here)
      transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
      transaction.feePayer = publicKey;

      const signed = await signTransaction(transaction);
      const signature = await connection.sendRawTransaction(signed.serialize());
      await connection.confirmTransaction(signature);

      // Verify with backend
      state.generationStep = 'analyzing';
      const verifyResponse = await api.post('/payment/verify', {
        signature,
        memo: state.paymentMemo,
        amount: state.expectedSolAmount,
        wallet: publicKey.toString()
      });

      if (verifyResponse.data.success) {
        // Fetch wallet activity
        const activity = await api.get(`/wallet/activity/${publicKey.toString()}`);
        state.setWalletActivity(activity.data);
        
        // Generate poem
        state.generationStep = 'generating';
        const poemResponse = await api.post('/poem/generate', {
          wallet: publicKey.toString(),
          style: state.selectedStyle,
          addons: state.selectedAddons,
          walletActivity: activity.data
        });

        state.setGeneratedPoem(poemResponse.data.poem, poemResponse.data.addons);
      }
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsPaying(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
      <div className="cyberpunk-modal">
        <h2 className="text-3xl font-mono mb-6 text-yellow-400">
          <GlitchText text="COMPLETE PAYMENT" />
        </h2>
        
        <div className="bg-gray-900 p-6 rounded-lg border-2 border-cyan-500">
          <p className="text-lg mb-4">Send <span className="text-magenta-400 font-bold">{state.expectedSolAmount} SOL</span></p>
          <p className="text-sm text-gray-400 mb-2">To:</p>
          <code className="block bg-black p-3 rounded font-mono text-cyan-300 break-all">
            {process.env.NEXT_PUBLIC_BOT_WALLET_ADDRESS}
          </code>
          
          <div className="mt-6">
            <p className="text-sm text-gray-400 mb-2">Memo (required):</p>
            <code className="block bg-black p-3 rounded font-mono text-yellow-300">
              {state.paymentMemo}
            </code>
          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <button
            onClick={handlePay}
            disabled={isPaying}
            className="cyberpunk-button-primary flex-1"
          >
            <GlitchText text={isPaying ? 'PROCESSING...' : 'PAY WITH WALLET →'} />
          </button>
          <button
            onClick={onClose}
            className="cyberpunk-button-secondary"
          >
            CANCEL
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-4">
          Payment verification may take up to 60 seconds
        </p>
      </div>
    </div>
  );
}