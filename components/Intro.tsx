
import React from 'react';

interface IntroProps {
  onStart: () => void;
}

const Intro: React.FC<IntroProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8 bg-gradient-to-b from-blue-100 to-green-50">
      <div className="relative">
        <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center text-8xl shadow-xl animate-bounce">
          🐰
        </div>
        <div className="absolute -top-4 -right-4 bg-yellow-400 p-3 rounded-full text-2xl shadow-lg">
          ✨
        </div>
      </div>
      
      <div className="space-y-4 max-w-md">
        <h1 className="text-4xl font-extrabold text-green-700">Petualangan Boni</h1>
        <p className="text-xl text-gray-600">
          Hai teman-teman! Namaku Boni. Aku ingin mengadakan Pesta Kebun, tapi aku butuh bantuanmu untuk mengumpulkan koin dan membeli perlengkapan!
        </p>
      </div>

      <button 
        onClick={onStart}
        className="bg-orange-500 hover:bg-orange-600 text-white text-2xl font-bold py-4 px-12 rounded-full shadow-xl transform transition hover:scale-105 active:scale-95"
      >
        Ayo Mulai! 🚀
      </button>
      
      <div className="text-sm text-green-600 font-medium">
        Belajar mencar uang, belanja, dan menabung!
      </div>
    </div>
  );
};

export default Intro;
