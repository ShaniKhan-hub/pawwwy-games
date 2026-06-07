import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TicTacToe } from './components/TicTacToe';
import { CatRunner } from './components/CatRunner';
import { Cat, ChevronRight, Gamepad2, Info } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'tictactoe' | 'runner'>('home');

  return (
    <div className="min-h-screen flex flex-col items-center">
      {/* Header */}
      <header className="w-full p-8 flex justify-between items-center max-w-6xl">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setActiveTab('home')}
        >
          <div className="bg-orange-500 p-2 rounded-2xl group-hover:rotate-12 transition-transform shadow-lg shadow-orange-200">
            <Cat className="text-white w-8 h-8" />
          </div>
          <h1 className="text-4xl font-display font-black tracking-tight text-orange-950">
            PAW<span className="text-orange-500">WWY</span>
          </h1>
        </div>

        <nav className="hidden md:flex bg-white/50 backdrop-blur-md px-6 py-2 rounded-full border border-orange-100 shadow-sm gap-2">
          {['home', 'tictactoe', 'runner'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
                activeTab === tab 
                  ? 'bg-orange-500 text-white shadow-md' 
                  : 'text-orange-900/60 hover:text-orange-600'
              }`}
            >
              {tab === 'home' ? 'Lobby' : tab === 'tictactoe' ? 'Kitty Cross' : 'CatDash'}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl px-4 pb-20 overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid gap-8 md:grid-cols-2 mt-12"
            >
              <div className="space-y-6">
                <h2 className="text-6xl font-display font-black leading-[1.1] text-orange-950">
                  Pick a <span className="text-orange-500 underline decoration-8 decoration-orange-200 underline-offset-8">Cat Game</span> and Start Playing!
                </h2>
                <p className="text-xl text-orange-900/60 leading-relaxed max-w-md">
                  A cozy collection of arcade classics reimagined with kittens. No internet? No problem! Our runner game has you covered.
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex -space-x-3">
                    <div className="w-12 h-12 rounded-full border-4 border-white bg-orange-200 overflow-hidden hover:z-10 transition-all hover:scale-110">
                       <img src="https://api.dicebear.com/7.x/bottts/svg?seed=cat1" alt="Cat user" />
                    </div>
                    <div className="w-12 h-12 rounded-full border-4 border-white bg-blue-200 overflow-hidden hover:z-10 transition-all hover:scale-110">
                       <img src="https://api.dicebear.com/7.x/bottts/svg?seed=cat2" alt="Cat user" />
                    </div>
                    <div className="w-12 h-12 rounded-full border-4 border-white bg-green-200 overflow-hidden hover:z-10 transition-all hover:scale-110">
                       <img src="https://api.dicebear.com/7.x/bottts/svg?seed=cat3" alt="Cat user" />
                    </div>
                  </div>
                  <span className="text-sm font-bold text-orange-900/40 uppercase tracking-widest whitespace-nowrap">Join 2.4k Cat Gamers</span>
                </div>
              </div>

              <div className="grid gap-4">
                <GameCard 
                  title="Kitty Cross" 
                  desc="Local VS or challenge our 'Super-Smart' feline AI."
                  icon={<Gamepad2 className="text-orange-500" />}
                  color="bg-white"
                  onClick={() => setActiveTab('tictactoe')}
                />
                <GameCard 
                  title="CatDash" 
                  desc="A fast-paced jumping adventure. How long can you last?"
                  icon={<Gamepad2 className="text-blue-500" />}
                  color="bg-white"
                  onClick={() => setActiveTab('runner')}
                />
              </div>
            </motion.div>
          )}

          {activeTab === 'tictactoe' && (
            <motion.div
              key="tictactoe"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-12"
            >
              <TicTacToe />
            </motion.div>
          )}

          {activeTab === 'runner' && (
            <motion.div
              key="runner"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-12"
            >
              <CatRunner />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full p-8 border-t border-orange-100 flex flex-col md:flex-row justify-between items-center gap-6 max-w-6xl opacity-50">
        <p className="text-sm font-medium text-orange-900/60 flex items-center gap-2">
          Built for Cat Lovers <Cat size={14} /> 2026
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-xs font-bold uppercase tracking-widest hover:text-orange-500 transition-colors">Privacy</a>
          <a href="#" className="text-xs font-bold uppercase tracking-widest hover:text-orange-500 transition-colors">Credits</a>
          <a href="#" className="text-xs font-bold uppercase tracking-widest hover:text-orange-500 transition-colors">Meow</a>
        </div>
      </footer>
    </div>
  );
}

function GameCard({ title, desc, icon, color, onClick }: { title: string, desc: string, icon: React.ReactNode, color: string, onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${color} p-8 rounded-[2.5rem] shadow-xl border-4 border-orange-100 text-left flex items-center justify-between group transition-all`}
    >
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-50 rounded-xl group-hover:bg-orange-100 transition-colors">
            {icon}
          </div>
          <h3 className="text-3xl font-display font-black text-orange-950">{title}</h3>
        </div>
        <p className="text-orange-900/50 font-medium leading-relaxed max-w-[240px]">{desc}</p>
      </div>
      <div className="bg-orange-950 text-white p-4 rounded-full group-hover:bg-orange-500 transition-colors shadow-lg">
        <ChevronRight size={24} strokeWidth={3} />
      </div>
    </motion.button>
  );
}

