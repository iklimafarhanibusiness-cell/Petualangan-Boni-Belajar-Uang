
import React, { useState, useEffect } from 'react';
import { GameState, Player, Item, AdventureLevel } from './types';
import Intro from './components/Intro';
import GameMap from './components/GameMap';
import WorkGame from './components/WorkGame';
import Shop from './components/Shop';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import { getAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<GameState>(GameState.INTRO);
  const [player, setPlayer] = useState<Player>({
    name: 'Boni',
    money: 0,
    inventory: [],
    totalEarned: 0,
    level: AdventureLevel.START
  });
  const [advice, setAdvice] = useState<string>('');
  const [showAdvice, setShowAdvice] = useState(false);

  // Initial guidance from Oli
  useEffect(() => {
    if (state === GameState.MAP && player.level === AdventureLevel.START) {
      triggerAdvice("mulai petualangan. Pergi ke Kebun Apel untuk cari koin pertama", 0, false);
    }
  }, [state]);

  const handleEarn = (amount: number) => {
    const newMoney = player.money + amount;
    const newTotal = player.totalEarned + amount;
    
    let newLevel = player.level;
    if (player.level === AdventureLevel.START && newMoney >= 5) {
      newLevel = AdventureLevel.FIRST_EARN;
    }

    setPlayer(prev => ({
      ...prev,
      money: newMoney,
      totalEarned: newTotal,
      level: newLevel
    }));

    const actionMsg = amount > 10 ? "bekerja sangat giat dan dapat banyak koin" : "berhasil memetik apel";
    triggerAdvice(actionMsg, newMoney, false);
    setTimeout(() => setState(GameState.MAP), 2000);
  };

  const handleBuy = (item: Item) => {
    if (player.money >= item.price) {
      const hasCarrot = item.id === '1' || player.inventory.some(i => i.id === '1');
      let newLevel = player.level;
      
      if (item.id === '1') { // Wortel is the milestone
        newLevel = AdventureLevel.CARROT_BOUGHT;
      }

      setPlayer(prev => ({
        ...prev,
        money: prev.money - item.price,
        inventory: [...prev.inventory, item],
        level: newLevel
      }));

      const isWasteful = item.type === 'want' && !hasCarrot;
      const msg = item.id === '1' ? "membeli wortel sehat! Sekarang Boni punya energi untuk menabung" : `membeli ${item.name}`;
      triggerAdvice(msg, player.money - item.price, isWasteful);
    }
  };

  const triggerAdvice = async (action: string, currentMoney: number, isWasteful: boolean) => {
    const text = await getAdvice(action, currentMoney, isWasteful);
    setAdvice(text);
    setShowAdvice(true);
    setTimeout(() => setShowAdvice(false), 8000);
  };

  const handleFinish = () => {
    setState(GameState.GOAL_MET);
  };

  return (
    <div className="relative min-h-screen bg-green-50 select-none">
      {state !== GameState.INTRO && state !== GameState.GOAL_MET && (
        <Header money={player.money} onBack={() => setState(GameState.MAP)} />
      )}

      {showAdvice && (
        <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-80 bg-white border-4 border-blue-400 p-4 rounded-3xl shadow-2xl z-[100] animate-bounce-in">
          <div className="flex gap-4 items-start">
            <div className="text-4xl">🦉</div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-blue-500 uppercase tracking-widest">Oli Bijak</div>
              <p className="text-sm text-gray-700 leading-tight">{advice}</p>
            </div>
          </div>
        </div>
      )}

      {state === GameState.INTRO && <Intro onStart={() => setState(GameState.MAP)} />}
      
      {state === GameState.MAP && <GameMap onNavigate={setState} playerLevel={player.level} />}
      
      {state === GameState.WORK && <WorkGame onEarn={handleEarn} difficulty={player.level} />}
      
      {state === GameState.SHOP && (
        <Shop 
          money={player.money} 
          onBuy={handleBuy} 
          inventory={player.inventory}
          level={player.level}
        />
      )}
      
      {state === GameState.DASHBOARD && (
        <Dashboard player={player} onFinish={handleFinish} />
      )}

      {state === GameState.GOAL_MET && (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-tr from-yellow-100 to-pink-100 text-center">
          <div className="text-9xl mb-8 animate-bounce">🎈🐰🥳</div>
          <h1 className="text-5xl font-black text-purple-700 mb-4">Pesta Kebun Boni!</h1>
          <p className="text-2xl text-purple-600 mb-8 max-w-lg">
            Hebat! Kamu sudah belajar bekerja, mendahulukan kebutuhan, dan menabung. Kamu pahlawan finansial cilik!
          </p>
          <button onClick={() => window.location.reload()} className="bg-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-xl shadow-lg">Main Lagi 🔄</button>
        </div>
      )}

      <style>{`
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          70% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); }
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}</style>
    </div>
  );
};

export default App;
