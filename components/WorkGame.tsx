
import React, { useState, useEffect } from 'react';
import { AdventureLevel } from '../types';

interface WorkGameProps {
  onEarn: (amount: number) => void;
  difficulty: AdventureLevel;
}

type GameObject = {
  id: number;
  type: 'apple' | 'golden' | 'bird';
  x: number;
  y: number;
};

const WorkGame: React.FC<WorkGameProps> = ({ onEarn, difficulty }) => {
  const [objects, setObjects] = useState<GameObject[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isStarted, setIsStarted] = useState(false);
  const [feedback, setFeedback] = useState<{ x: number, y: number, text: string } | null>(null);

  useEffect(() => {
    if (isStarted && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      
      const spawner = setInterval(() => {
        const rand = Math.random();
        let type: 'apple' | 'golden' | 'bird' = 'apple';
        
        if (rand > 0.85) type = 'golden';
        // Only spawn birds if they are at least level 1
        else if (difficulty >= AdventureLevel.FIRST_EARN && rand < 0.2) type = 'bird';

        setObjects(prev => [
          ...prev, 
          { id: Date.now(), type, x: Math.random() * 80 + 10, y: Math.random() * 60 + 20 }
        ]);
      }, 700);

      // Auto-remove birds if not clicked (and steal coins!)
      const birdTheft = setInterval(() => {
        setObjects(prev => {
          const birds = prev.filter(o => o.type === 'bird');
          if (birds.length > 0) {
            setScore(s => Math.max(0, s - 1));
            return prev.filter(o => o.type !== 'bird');
          }
          return prev;
        });
      }, 3000);

      return () => {
        clearInterval(timer);
        clearInterval(spawner);
        clearInterval(birdTheft);
      };
    } else if (timeLeft === 0 && isStarted) {
      onEarn(score);
      setIsStarted(false);
    }
  }, [isStarted, timeLeft, score, difficulty]);

  const handleObjectClick = (obj: GameObject) => {
    setObjects(prev => prev.filter(o => o.id !== obj.id));
    
    let points = 0;
    if (obj.type === 'apple') points = 1;
    if (obj.type === 'golden') points = 5;
    if (obj.type === 'bird') {
        points = 0; // Just chasing it away
        showFeedback(obj.x, obj.y, "Hush! 🕊️");
        return;
    }

    setScore(prev => prev + points);
    showFeedback(obj.x, obj.y, `+${points}`);
  };

  const showFeedback = (x: number, y: number, text: string) => {
    setFeedback({ x, y, text });
    setTimeout(() => setFeedback(null), 800);
  };

  if (!isStarted && timeLeft === 15) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-orange-50 pt-24">
        <div className="bg-white p-8 rounded-3xl shadow-xl text-center max-w-sm border-4 border-orange-400">
          <div className="text-7xl mb-4">🌳</div>
          <h2 className="text-2xl font-bold text-orange-700 mb-4">Kebun Apel</h2>
          <p className="text-gray-600 mb-6">
            Petik Apel Merah (1) dan Apel Emas (5).<br/>
            {difficulty >= AdventureLevel.FIRST_EARN && <span className="text-red-500 font-bold">Hati-hati Burung Pencuri! Klik burung untuk mengusirnya.</span>}
          </p>
          <button onClick={() => setIsStarted(true)} className="w-full bg-orange-500 text-white font-bold py-3 rounded-2xl text-xl">Mulai Kerja!</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100 overflow-hidden relative pt-24">
      <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-white/80 px-6 py-2 rounded-full font-bold text-xl shadow-md z-10 flex gap-4">
        <span className="text-blue-600">⏱️ {timeLeft}s</span>
        <span className="text-orange-600">💰 {score}</span>
      </div>

      {feedback && (
        <div 
          className="absolute font-bold text-2xl animate-ping pointer-events-none z-50 text-orange-500"
          style={{ left: `${feedback.x}%`, top: `${feedback.y}%` }}
        >
          {feedback.text}
        </div>
      )}

      <div className="absolute bottom-0 w-full h-48 bg-green-500"></div>
      <div className="absolute bottom-40 left-1/2 -translate-x-1/2 text-[15rem] opacity-30 select-none pointer-events-none">🌳</div>

      {objects.map(obj => (
        <button
          key={obj.id}
          onClick={() => handleObjectClick(obj)}
          className={`absolute text-6xl cursor-pointer transition-transform hover:scale-125 ${obj.type === 'bird' ? 'animate-pulse' : 'animate-bounce'}`}
          style={{ left: `${obj.x}%`, top: `${obj.y}%` }}
        >
          {obj.type === 'apple' && '🍎'}
          {obj.type === 'golden' && '🌟'}
          {obj.type === 'bird' && '🐦'}
        </button>
      ))}
    </div>
  );
};

export default WorkGame;
