
import React from 'react';
import { Player } from '../types';
import { TARGET_GOAL } from '../constants';

interface DashboardProps {
  player: Player;
  onFinish: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ player, onFinish }) => {
  const progress = Math.min((player.money / TARGET_GOAL) * 100, 100);
  const needsCount = player.inventory.filter(i => i.type === 'need').length;
  const wantsCount = player.inventory.filter(i => i.type === 'want').length;

  return (
    <div className="min-h-screen bg-purple-50 p-6 pt-24">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Progress Card */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-purple-400">
          <h2 className="text-2xl font-bold text-purple-700 mb-2">Tabungan Pesta Kebun</h2>
          <div className="flex justify-between text-sm font-bold text-gray-500 mb-2">
            <span>{player.money} Koin Terkumpul</span>
            <span>Target: {TARGET_GOAL} Koin</span>
          </div>
          <div className="w-full bg-purple-100 h-6 rounded-full overflow-hidden mb-6">
            <div 
              className="h-full bg-gradient-to-r from-purple-400 to-purple-600 transition-all duration-1000"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          {player.money >= TARGET_GOAL ? (
            <button 
              onClick={onFinish}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl text-xl animate-pulse shadow-xl"
            >
              🎉 Rayakan Pesta Sekarang! 🎉
            </button>
          ) : (
            <p className="text-center text-purple-600 font-medium">
              Ayo kumpulkan {TARGET_GOAL - player.money} koin lagi untuk mulai berpesta!
            </p>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-green-100 p-6 rounded-3xl text-center border-b-4 border-green-300">
            <div className="text-3xl mb-2">🥦</div>
            <div className="text-2xl font-bold text-green-700">{needsCount}</div>
            <div className="text-xs font-bold text-green-600 uppercase">Kebutuhan</div>
          </div>
          <div className="bg-pink-100 p-6 rounded-3xl text-center border-b-4 border-pink-300">
            <div className="text-3xl mb-2">🧸</div>
            <div className="text-2xl font-bold text-pink-700">{wantsCount}</div>
            <div className="text-xs font-bold text-pink-600 uppercase">Keinginan</div>
          </div>
        </div>

        {/* Inventory */}
        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Tas Boni ({player.inventory.length})</h3>
          {player.inventory.length === 0 ? (
            <div className="text-center py-8 text-gray-400">Tas masih kosong...</div>
          ) : (
            <div className="flex flex-wrap gap-4">
              {player.inventory.map(item => (
                <div key={item.id} className="text-4xl bg-gray-100 p-3 rounded-2xl shadow-sm" title={item.name}>
                  {item.icon}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
