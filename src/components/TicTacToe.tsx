import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GingerCat, TuxedoCat } from './CatIcons';
import { RefreshCw, Users, User, Trophy } from 'lucide-react';

type Player = 'Ginger' | 'Tuxedo' | null;

export const TicTacToe = () => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [isSinglePlayer, setIsSinglePlayer] = useState(true);
  const [winner, setWinner] = useState<{ player: Player; line: number[] | null } | null>(null);

  const checkWinner = (squares: Player[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { player: squares[a], line: lines[i] };
      }
    }
    if (squares.every(s => s !== null)) return { player: null, line: null };
    return null;
  };

  const handleClick = (i: number) => {
    if (winner || board[i]) return;
    const newBoard = [...board];
    newBoard[i] = isXNext ? 'Ginger' : 'Tuxedo';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  const makeAiMove = useCallback((currentBoard: Player[]) => {
    const emptySquares = currentBoard.map((s, i) => s === null ? i : null).filter(s => s !== null) as number[];
    if (emptySquares.length === 0 || winner) return;

    // Simple AI: Try to win, then block, then random
    // We'll use a simple strategy for now
    const nextSquare = emptySquares[Math.floor(Math.random() * emptySquares.length)];
    const newBoard = [...currentBoard];
    newBoard[nextSquare] = 'Tuxedo';
    setBoard(newBoard);
    setIsXNext(true);
  }, [winner]);

  useEffect(() => {
    const result = checkWinner(board);
    if (result) {
      setWinner(result);
    } else if (isSinglePlayer && !isXNext) {
      const timer = setTimeout(() => makeAiMove(board), 500);
      return () => clearTimeout(timer);
    }
  }, [board, isSinglePlayer, isXNext, makeAiMove]);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white/50 backdrop-blur-sm rounded-3xl shadow-xl border-4 border-orange-200 max-w-md mx-auto">
      <h2 className="text-3xl font-display font-extrabold text-orange-600 mb-6 flex items-center gap-2">
        <GingerCat className="w-10 h-10" /> Kitty Cross
      </h2>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => { setIsSinglePlayer(true); resetGame(); }}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all ${isSinglePlayer ? 'bg-orange-500 text-white shadow-lg' : 'bg-orange-100 text-orange-600 hover:bg-orange-200'}`}
        >
          <User size={18} /> VS AI
        </button>
        <button
          onClick={() => { setIsSinglePlayer(false); resetGame(); }}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all ${!isSinglePlayer ? 'bg-orange-500 text-white shadow-lg' : 'bg-orange-100 text-orange-600 hover:bg-orange-200'}`}
        >
          <Users size={18} /> 2 Players
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 bg-orange-100 p-3 rounded-2xl border-2 border-orange-200 shadow-inner">
        {board.map((square, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            disabled={!!winner || !!square || (isSinglePlayer && !isXNext)}
            className={`w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-xl shadow-md flex items-center justify-center transition-all hover:scale-95 active:scale-90 ${winner?.line?.includes(i) ? 'bg-green-100 ring-4 ring-green-400 z-10' : ''}`}
          >
            <AnimatePresence mode="wait">
              {square === 'Ginger' && (
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  className="w-14 h-14"
                >
                  <GingerCat />
                </motion.div>
              )}
              {square === 'Tuxedo' && (
                <motion.div
                  initial={{ scale: 0, rotate: 45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  className="w-14 h-14"
                >
                  <TuxedoCat />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-4 w-full">
        {winner ? (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex flex-col items-center"
          >
            <div className="text-2xl font-bold text-orange-700 flex items-center gap-2 mb-2">
              <Trophy className="text-yellow-500" />
              {winner.player ? `${winner.player} Cat Wins!` : "It's a Meow-Draw!"}
            </div>
            <button
              onClick={resetGame}
              className="flex items-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-full font-bold shadow-lg hover:bg-orange-700 transition-all hover:scale-105 active:translate-y-1"
            >
              <RefreshCw size={20} /> Play Again
            </button>
          </motion.div>
        ) : (
          <div className="text-xl font-semibold text-slate-600 flex items-center gap-3">
            <span>Next Player:</span>
            <div className="w-10 h-10">
              {isXNext ? <GingerCat /> : <TuxedoCat />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
