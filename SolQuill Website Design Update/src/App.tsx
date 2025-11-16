import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { CreatePoemPage } from './components/CreatePoemPage';
import { AddOnsPage } from './components/AddOnsPage';
import { ScrapbookPage } from './components/ScrapbookPage';
import { PoetryDuelPage } from './components/PoetryDuelPage';
import { WalletPage } from './components/WalletPage';
import { AdminDashboard } from './components/AdminDashboard';
import { GiveBackPage } from './components/GiveBackPage';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { GlitchBackground } from './components/GlitchBackground';

export type Page = 'home' | 'create' | 'addons' | 'scrapbook' | 'duel' | 'wallet' | 'admin' | 'giveback';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  const connectWallet = () => {
    // Simulate wallet connection
    const mockAddress = 'SoLQ' + Math.random().toString(36).substring(2, 15).toUpperCase();
    setWalletAddress(mockAddress);
    setWalletConnected(true);
    // Randomly set admin for demo purposes
    setIsAdmin(Math.random() > 0.7);
  };

  const disconnectWallet = () => {
    setWalletConnected(false);
    setWalletAddress('');
    setIsAdmin(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} onConnectWallet={connectWallet} walletConnected={walletConnected} />;
      case 'create':
        return <CreatePoemPage walletConnected={walletConnected} onConnectWallet={connectWallet} />;
      case 'addons':
        return <AddOnsPage />;
      case 'scrapbook':
        return <ScrapbookPage />;
      case 'duel':
        return <PoetryDuelPage />;
      case 'wallet':
        return <WalletPage walletAddress={walletAddress} walletConnected={walletConnected} />;
      case 'admin':
        return isAdmin ? <AdminDashboard /> : <HomePage onNavigate={setCurrentPage} onConnectWallet={connectWallet} walletConnected={walletConnected} />;
      case 'giveback':
        return <GiveBackPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} onConnectWallet={connectWallet} walletConnected={walletConnected} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white relative overflow-x-hidden">
      <GlitchBackground />
      <Navigation 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        walletConnected={walletConnected}
        walletAddress={walletAddress}
        onConnectWallet={connectWallet}
        onDisconnectWallet={disconnectWallet}
        isAdmin={isAdmin}
      />
      <main className="relative z-10">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}