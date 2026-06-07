import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Play, Trophy } from 'lucide-react';
import { GingerCat } from './CatIcons';

const GRAVITY = 0.6;
const JUMP_FORCE = -12;
const GROUND_HEIGHT = 40;
const INITIAL_SPEED = 5;
const SPEED_INCREMENT = 0.001;

export const CatRunner = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameOver'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const requestRef = useRef<number>(null);

  // Game state refs to avoid closure issues in loop
  const catRef = useRef({
    x: 50,
    y: 0,
    vy: 0,
    width: 50,
    height: 50,
    grounded: false
  });

  const obstaclesRef = useRef<{ x: number; y: number; width: number; height: number }[]>([]);
  const frameRef = useRef(0);
  const speedRef = useRef(INITIAL_SPEED);

  const handleJump = () => {
    if (gameState === 'playing' && catRef.current.grounded) {
      catRef.current.vy = JUMP_FORCE;
      catRef.current.grounded = false;
    } else if (gameState !== 'playing') {
      startGame();
    }
  };

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    speedRef.current = INITIAL_SPEED;
    obstaclesRef.current = [];
    catRef.current.y = 200;
    catRef.current.vy = 0;
    frameRef.current = 0;
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        handleJump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  const update = () => {
    if (gameState !== 'playing') return;

    // Cat physics
    catRef.current.vy += GRAVITY;
    catRef.current.y += catRef.current.vy;

    const canvasHeight = canvasRef.current?.height || 300;
    const groundY = canvasHeight - GROUND_HEIGHT - catRef.current.height;

    if (catRef.current.y > groundY) {
      catRef.current.y = groundY;
      catRef.current.vy = 0;
      catRef.current.grounded = true;
    }

    // Spawn obstacles
    frameRef.current++;
    speedRef.current += SPEED_INCREMENT;

    if (frameRef.current % Math.floor(100 / (speedRef.current / 5)) === 0) {
      obstaclesRef.current.push({
        x: canvasRef.current?.width || 800,
        y: canvasHeight - GROUND_HEIGHT - 40,
        width: 30,
        height: 40
      });
    }

    // Move obstacles
    obstaclesRef.current.forEach(obs => {
      obs.x -= speedRef.current;
    });

    // Collision detection
    const cat = catRef.current;
    for (const obs of obstaclesRef.current) {
      // Shrink hitbox slightly for better feel
      if (
        cat.x < obs.x + obs.width - 10 &&
        cat.x + cat.width - 10 > obs.x &&
        cat.y < obs.y + obs.height - 10 &&
        cat.y + cat.height - 10 > obs.y
      ) {
        setGameState('gameOver');
        setHighScore(prev => Math.max(prev, Math.floor(score)));
        return;
      }
    }

    // Remove off-screen obstacles
    obstaclesRef.current = obstaclesRef.current.filter(obs => obs.x + obs.width > 0);

    setScore(prev => prev + speedRef.current / 60);
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    const width = canvasRef.current?.width || 800;
    const height = canvasRef.current?.height || 300;

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Ground
    ctx.beginPath();
    ctx.moveTo(0, height - GROUND_HEIGHT);
    ctx.lineTo(width, height - GROUND_HEIGHT);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Cat (Represented by a path or simplified SVG-like draw)
    const { x, y } = catRef.current;
    
    // Draw simplified Ginger Cat
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.ellipse(x + 25, y + 25, 20, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    // Ears
    ctx.moveTo(x + 10, y + 15); ctx.lineTo(x + 18, y + 22); ctx.lineTo(x + 8, y + 25); ctx.fill();
    ctx.moveTo(x + 40, y + 15); ctx.lineTo(x + 32, y + 22); ctx.lineTo(x + 42, y + 25); ctx.fill();
    // Eyes
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.arc(x + 18, y + 22, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 32, y + 22, 2.5, 0, Math.PI * 2); ctx.fill();

    // Obstacles (Cacti)
    ctx.fillStyle = '#22c55e';
    obstaclesRef.current.forEach(obs => {
      ctx.fillRect(obs.x + 10, obs.y, 10, obs.height); // Trunk
      ctx.fillRect(obs.x, obs.y + 10, 10, 5); // Left arm
      ctx.fillRect(obs.x + 20, obs.y + 15, 10, 5); // Right arm
    });
  };

  const loop = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        update();
        draw(ctx);
      }
    }
    requestRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(loop);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState, score]);

  return (
    <div className="flex flex-col items-center bg-white/50 backdrop-blur-sm rounded-3xl shadow-xl border-4 border-orange-200 overflow-hidden w-full max-w-2xl mx-auto">
      <div className="w-full bg-orange-100 p-4 flex justify-between items-center border-b-2 border-orange-200">
        <h2 className="text-2xl font-display font-bold text-orange-600 flex items-center gap-2">
          <GingerCat className="w-8 h-8" /> CatDash
        </h2>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-xs uppercase font-bold text-orange-400">Score</span>
            <span className="text-xl font-mono font-bold text-slate-700">{Math.floor(score).toString().padStart(5, '0')}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs uppercase font-bold text-orange-400">High Score</span>
            <span className="text-xl font-mono font-bold text-slate-400">{highScore.toString().padStart(5, '0')}</span>
          </div>
        </div>
      </div>

      <div className="relative w-full h-[300px] cursor-pointer touch-none" onClick={handleJump}>
        <canvas
          ref={canvasRef}
          width={800}
          height={300}
          className="w-full h-full"
        />

        <AnimatePresence>
          {gameState === 'idle' && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-white/40"
            >
              <div className="bg-white p-8 rounded-full shadow-2xl flex flex-col items-center animate-bounce">
                <Play size={48} className="text-orange-500 mb-2 fill-orange-500" />
                <span className="font-bold text-orange-600 uppercase tracking-widest text-sm">Click to Jump</span>
              </div>
            </motion.div>
          )}

          {gameState === 'gameOver' && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-red-500/20 backdrop-blur-sm"
            >
              <div className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-red-200 flex flex-col items-center space-y-4">
                <h3 className="text-4xl font-display font-black text-red-600 uppercase">Game Over</h3>
                <div className="flex items-center gap-2 text-xl font-bold text-slate-700">
                   Score: {Math.floor(score)}
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); startGame(); }}
                  className="flex items-center gap-2 px-8 py-4 bg-orange-600 text-white rounded-full font-bold shadow-lg hover:bg-orange-700 transition-all hover:scale-105 active:translate-y-1"
                >
                  <RefreshCw size={24} /> Try Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full bg-slate-50 p-4 text-center">
        <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">Use SPACEBAR or Click to Jump</p>
      </div>
    </div>
  );
};
