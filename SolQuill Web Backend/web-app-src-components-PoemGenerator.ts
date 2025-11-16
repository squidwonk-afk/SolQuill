import { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { AddOnSelector } from './AddOnSelector';
import { PaymentModal } from './PaymentModal';
import { GenerationStatus } from './GenerationStatus';
import { useWallet } from '@solana/wallet-adapter-react';
import { api } from '../utils/api';
import { GlitchText } from './GlitchText';
import styles from '../styles/PoemGenerator.module.css';

const POEM_STYLES = [
  { id: 'tech-mystic', name: '🤖 Tech Mystic', desc: 'Cyber-mystical verses with code metaphors' },
  { id: 'soul-deep', name: '🌊 Soul Deep', desc: 'Philosophical explorations of digital existence' },
  { id: 'funny', name: '😂 Funny', desc: 'Witty roasts of crypto culture' },
  { id: 'raw', name: '🔥 Raw & Real', desc: 'Unfiltered street poetry' }
];

export function PoemGenerator() {
  const { connected } = useWallet();
  const state = useAppState();
  const [showPayment, setShowPayment] = useState(false);

  const handleStyleSelect = async (style: string) => {
    state.setStyle(style);
  };

  const handleStartGeneration = async () => {
    if (!state.connectedWallet || !state.selectedStyle) return;
    
    state.reset();
    state.isGenerating = true;
    state.generationStep = 'payment';

    try {
      // Create poem request and get payment details
      const response = await api.post('/poem/create', {
        wallet: state.connectedWallet,
        style: state.selectedStyle,
        addons: state.selectedAddons
      });

      state.setPayment(response.data.payment.memo, response.data.payment.amountSol);
      setShowPayment(true);
    } catch (error) {
      console.error('Failed to initiate poem:', error);
      state.reset();
    }
  };

  if (!connected) {
    return (
      <div className={styles.generatorContainer}>
        <div className="cyberpunk-card">
          <GlitchText text="CONNECT YOUR WALLET TO BEGIN" />
          <p className="text-cyan-300 mt-4">Your on-chain story awaits...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.generatorContainer}>
      {/* Style Selection */}
      {!state.isGenerating && (
        <div className="cyberpunk-card mb-6">
          <h2 className="text-2xl font-mono mb-6 text-magenta-400">
            <GlitchText text="SELECT YOUR POETIC STYLE" />
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {POEM_STYLES.map((style) => (
              <button
                key={style.id}
                onClick={() => handleStyleSelect(style.id)}
                className={`cyberpunk-button ${
                  state.selectedStyle === style.id ? 'active' : ''
                } p-4 text-left`}
              >
                <div className="font-bold">{style.name}</div>
                <div className="text-xs text-gray-400">{style.desc}</div>
              </button>
            ))}
          </div>

          <AddOnSelector />

          {state.selectedStyle && (
            <button
              onClick={handleStartGeneration}
              className="cyberpunk-button-primary w-full mt-6"
            >
              <GlitchText text="GENERATE POEM →" />
            </button>
          )}
        </div>
      )}

      {/* Payment Modal */}
      {showPayment && state.generationStep === 'payment' && (
        <PaymentModal onClose={() => setShowPayment(false)} />
      )}

      {/* Generation Status */}
      {state.isGenerating && state.generationStep !== 'payment' && (
        <GenerationStatus />
      )}

      {/* Generated Poem */}
      {state.generatedPoem && (
        <div className="cyberpunk-card mt-6">
          <div className="whitespace-pre-wrap">{state.generatedPoem}</div>
          <div className="mt-6 flex gap-4">
            <button
              onClick={() => api.post('/scrapbook/publish', {
                poem: state.generatedPoem,
                wallet: state.connectedWallet,
                style: state.selectedStyle,
                addons: state.selectedAddons
              })}
              className="cyberpunk-button-secondary"
            >
              📚 PUBLISH TO SCRAPBOOK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}