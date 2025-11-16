import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { WalletModalButton } from '@solana/wallet-adapter-react-ui';
import { useEffect } from 'react';
import { useAppState } from '../hooks/useAppState';
import { GlitchText } from './GlitchText';
import '@solana/wallet-adapter-react-ui/styles.css';

export function WalletConnect() {
  const { publicKey, connected } = useWallet();
  const { setWallet } = useAppState();

  useEffect(() => {
    if (connected && publicKey) {
      setWallet(publicKey.toString());
    } else {
      setWallet(null);
    }
  }, [connected, publicKey, setWallet]);

  return (
    <div className="wallet-connect-container">
      <WalletModalButton className="cyberpunk-button">
        <GlitchText text={connected ? 'WALLET CONNECTED' : 'CONNECT WALLET'} />
      </WalletModalButton>
      {connected && publicKey && (
        <div className="wallet-address">
          <GlitchText text={`${publicKey.toString().slice(0, 4)}...${publicKey.toString().slice(-4)}`} />
        </div>
      )}
    </div>
  );
}