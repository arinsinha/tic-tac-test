import React, { useState, useEffect } from 'react';
    import Board from './components/Board';
    import { RefreshCcw } from 'lucide-react';

    function calculateWinner(squares: ('X' | 'O' | null)[]) {
      const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
      ];
      for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
          return squares[a];
        }
      }
      return null;
    }

    function App() {
      const [history, setHistory] = useState<('X' | 'O' | null)[][]>([Array(9).fill(null)]);
      const [currentMove, setCurrentMove] = useState(0);
      const xIsNext = currentMove % 2 === 0;
      const currentSquares = history[currentMove];

      const winner = calculateWinner(currentSquares);
      const isDraw = !winner && currentSquares.every(square => square !== null);

      const handleClick = (i: number) => {
        if (currentSquares[i] || winner) {
          return;
        }
        const nextSquares = currentSquares.slice();
        nextSquares[i] = xIsNext ? 'X' : 'O';
        const nextHistory = history.slice(0, currentMove + 1).concat([nextSquares]);
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
      };

      const jumpTo = (nextMove: number) => {
        setCurrentMove(nextMove);
      };

      const resetGame = () => {
        setHistory([Array(9).fill(null)]);
        setCurrentMove(0);
      };

      let status;
      if (winner) {
        status = `Winner: ${winner}`;
      } else if (isDraw) {
        status = 'Draw!';
      } else {
        status = `Next player: ${xIsNext ? 'X' : 'O'}`;
      }

      return (
        <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-200 flex flex-col items-center justify-center p-4">
          <h1 className="text-6xl font-extrabold text-gray-800 mb-8 drop-shadow-lg">Tic Tac Toe</h1>
          <div className="bg-white p-8 rounded-3xl shadow-2xl border-4 border-purple-300 flex flex-col items-center space-y-8">
            <div className="text-3xl font-semibold text-gray-700 mb-4">
              {status}
            </div>
            <Board squares={currentSquares} onClick={handleClick} />
            <button
              onClick={resetGame}
              className="mt-6 px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <RefreshCcw size={20} />
              <span>Reset Game</span>
            </button>
            <div className="mt-4 text-center">
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Game History</h3>
              <ol className="list-none p-0 space-y-2">
                {history.map((_, move) => {
                  const description = move === 0 ? 'Go to game start' : `Go to move #${move}`;
                  return (
                    <li key={move}>
                      <button
                        onClick={() => jumpTo(move)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                          move === currentMove
                            ? 'bg-blue-500 text-white shadow-md'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {description}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      );
    }

    export default App;
