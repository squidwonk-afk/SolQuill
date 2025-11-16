import { create } from 'zustand';
import { WalletContextState } from '@solana/wallet-adapter-react';

interface AppState {
  // UI State
  connectedWallet: string | null;
  isGenerating: boolean;
  generationStep: 'idle' | 'payment' | 'analyzing' | 'generating' | 'addons' | 'complete';
  
  // Poem Data
  selectedStyle: string | null;
  selectedAddons: string[];
  paymentMemo: string | null;
  expectedSolAmount: string | null;
  walletActivity: any | null;
  generatedPoem: string | null;
  addonResults: any[];
  
  // Actions
  setWallet: (wallet: string | null) => void;
  setStyle: (style: string) => void;
  toggleAddon: (addon: string) => void;
  setPayment: (memo: string, amount: string) => void;
  setWalletActivity: (activity: any) => void;
  setGeneratedPoem: (poem: string, addons: any[]) => void;
  reset: () => void;
}

export const useAppState = create<AppState>((set) => ({
  connectedWallet: null,
  isGenerating: false,
  generationStep: 'idle',
  selectedStyle: null,
  selectedAddons: [],
  paymentMemo: null,
  expectedSolAmount: null,
  walletActivity: null,
  generatedPoem: null,
  addonResults: [],

  setWallet: (wallet) => set({ connectedWallet: wallet }),
  setStyle: (style) => set({ selectedStyle: style }),
  toggleAddon: (addon) => set((state) => ({
    selectedAddons: state.selectedAddons.includes(addon)
      ? state.selectedAddons.filter(a => a !== addon)
      : [...state.selectedAddons, addon]
  })),
  setPayment: (memo, amount) => set({ paymentMemo: memo, expectedSolAmount: amount }),
  setWalletActivity: (activity) => set({ walletActivity: activity }),
  setGeneratedPoem: (poem, addons) => set({ 
    generatedPoem: poem, 
    addonResults: addons,
    generationStep: 'complete'
  }),
  reset: () => set({
    isGenerating: false,
    generationStep: 'idle',
    selectedStyle: null,
    selectedAddons: [],
    paymentMemo: null,
    expectedSolAmount: null,
    walletActivity: null,
    generatedPoem: null,
    addonResults: []
  })
}));