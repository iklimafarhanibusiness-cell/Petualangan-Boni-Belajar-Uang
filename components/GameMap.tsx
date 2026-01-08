
import React from 'react';
import { GameState, AdventureLevel } from '../types';

interface GameMapProps {
  onNavigate: (state: GameState) => void;
  playerLevel: AdventureLevel;
}

const GameMap: React.FC<GameMapProps> = ({ onNavigate, playerLevel }) => {
  const isShopLocked = playerLevel === AdventureLevel.START;
  const isDashboardLocked = playerLevel < AdventureLevel.CARROT_BOUGHT;

  return (
    <div className="min-h-screen p-8 pt-24 bg-[url('https://picsum.photos/id/10/1200/800')] bg-cover bg-center flex flex-col items-center">
      <div className="bg-white/90 p-4 rounded-2xl mb-8 shadow-md border-2 border-green-400 max-w-md text-center">
        <p className="text-green-800 font-bold">
          {playerLevel === AdventureLevel.START && "🎯 Tugas: Kumpulkan 5 koin di Kebun Apel!"}
          {playerLevel === AdventureLevel.FIRST_EARN && "🎯 Tugas: Pergi ke Toko dan beli Wortel Sehat!"}
          {playerLevel === AdventureLevel.CARROT_BOUGHT && "🎯 Tugas: Kumpulkan 30 koin untuk Pesta Kebun!"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        <button 
          onClick={() => onNavigate(GameState.WORK)}
          className="group relative bg-white/95 p-8 rounded-3xl shadow-2xl hover:bg-white transition-all transform hover:-translate-y-2 border-4 border-orange-400"
        >
          <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">🍎</div>
          <h2 className="text-2xl font-bold text-orange-600">Kebun Apel</h2>
          <p className="text-gray-600">Tempat Boni bekerja mencari koin.</p>
          <div className="mt-4 inline-block bg-orange-100 text-orange-700 px-4 py-1 rounded-full font-bold">Terbuka ✅</div>
        </button>

        <button 
          disabled={isShopLocked}
          onClick={() => onNavigate(GameState.SHOP)}
          className={`group relative p-8 rounded-3xl shadow-2xl transition-all transform border-4 ${
            isShopLocked ? 'bg-gray-200 border-gray-400 grayscale cursor-not-allowed' : 'bg-white/95 hover:bg-white hover:-translate-y-2 border-blue-400'
          }`}
        >
          <div className="text-6xl mb-4">{isShopLocked ? '🔒' : '🏪'}</div>
          <h2 className={`text-2xl font-bold ${isShopLocked ? 'text-gray-500' : 'text-blue-600'}`}>Toko Desa</h2>
          <p className="text-gray-600">{isShopLocked ? 'Cari koin dulu untuk membuka!' : 'Gunakan koinmu untuk belanja.'}</p>
        </button>

        <button 
          disabled={isDashboardLocked}
          onClick={() => onNavigate(GameState.DASHBOARD)}
          className={`group relative p-8 rounded-3xl shadow-2xl transition-all transform border-4 md:col-span-2 ${
            isDashboardLocked ? 'bg-gray-200 border-gray-400 grayscale cursor-not-allowed' : 'bg-white/95 hover:bg-white hover:-translate-y-2 border-purple-400'
          }`}
        >
          <div className="text-6xl mb-4">{isDashboardLocked ? '🔒' : '🏆'}</div>
          <h2 className={`text-2xl font-bold ${isDashboardLocked ? 'text-gray-500' : 'text-purple-600'}`}>Rencana Pesta</h2>
          <p className="text-gray-600">{isDashboardLocked ? 'Beli kebutuhan dasar (Wortel) dulu!' : 'Lihat tabungan pestamu.'}</p>
        </button>
      </div>
    </div>
  );
};

export default GameMap;
