
import React from 'react';

interface HeaderProps {
  money: number;
  onBack?: () => void;
}

const Header: React.FC<HeaderProps> = ({ money, onBack }) => {
  return (
    <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-green-200 p-4 flex justify-between items-center z-50">
      <button 
        onClick={onBack}
        className="bg-green-100 hover:bg-green-200 text-green-700 font-bold py-2 px-4 rounded-full transition-all"
      >
        🏠 Peta Utama
      </button>
      <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full border-2 border-yellow-400">
        <span className="text-2xl">💰</span>
        <span className="text-xl font-bold text-yellow-800">{money} Koin</span>
      </div>
    </div>
  );
};

export default Header;
