
import React from 'react';
import { Item, AdventureLevel } from '../types';
import { SHOP_ITEMS } from '../constants';

interface ShopProps {
  money: number;
  onBuy: (item: Item) => void;
  inventory: Item[];
  level: AdventureLevel;
}

const Shop: React.FC<ShopProps> = ({ money, onBuy, inventory, level }) => {
  return (
    <div className="min-h-screen bg-blue-50 p-6 pt-24">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-6 rounded-3xl shadow-lg mb-8 flex items-center gap-6 border-b-8 border-blue-200">
          <div className="text-6xl">🏪</div>
          <div>
            <h2 className="text-3xl font-bold text-blue-700">Toko Pak Beruang</h2>
            <p className="text-gray-600">
              {level === AdventureLevel.FIRST_EARN ? "Beli Wortel Sehat dulu supaya Boni punya banyak energi!" : "Gunakan koin dengan bijak, ya!"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {SHOP_ITEMS.map(item => {
            const isOwned = inventory.find(i => i.id === item.id);
            const canAfford = money >= item.price;
            const isHighPriority = level === AdventureLevel.FIRST_EARN && item.id === '1';

            return (
              <div 
                key={item.id} 
                className={`bg-white p-6 rounded-3xl shadow-md border-4 transition-all ${
                  isOwned ? 'border-gray-200 opacity-60' : 
                  isHighPriority ? 'border-yellow-400 scale-105 animate-pulse shadow-yellow-200' :
                  item.type === 'need' ? 'border-green-200' : 'border-pink-200'
                }`}
              >
                {isHighPriority && <div className="bg-yellow-400 text-white text-[10px] font-bold px-2 py-1 rounded-full absolute -top-3 left-1/2 -translate-x-1/2 uppercase">Paling Penting!</div>}
                <div className="text-5xl mb-4 text-center">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 text-center">{item.name}</h3>
                <p className="text-sm text-gray-500 text-center mb-4 h-10">{item.description}</p>
                
                <div className="flex justify-between items-center mb-4 bg-gray-50 p-2 rounded-xl">
                  <span className="font-bold text-blue-600">💰 {item.price}</span>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                    item.type === 'need' ? 'bg-green-100 text-green-700' : 'bg-pink-100 text-pink-700'
                  }`}>
                    {item.type === 'need' ? 'Kebutuhan' : 'Keinginan'}
                  </span>
                </div>

                <button 
                  disabled={isOwned || !canAfford}
                  onClick={() => onBuy(item)}
                  className={`w-full py-2 rounded-xl font-bold transition-all ${
                    isOwned ? 'bg-gray-300 text-white cursor-not-allowed' :
                    canAfford ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg active:scale-95' :
                    'bg-red-100 text-red-400 cursor-not-allowed'
                  }`}
                >
                  {isOwned ? 'Sudah Punya' : !canAfford ? 'Uang Kurang' : 'Beli Sekarang'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Shop;
