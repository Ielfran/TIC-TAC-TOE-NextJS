"use client";
import { useState } from 'react';
function Square({ value, onSquareClick, isWinningSquare }) {
  return (
    <button
      className={`w-20 h-20 text-4xl font-bold border-2 border-black flex items-center justify-center transition-colors
        ${isWinningSquare ? 'bg-green-200' : 'bg-white hover:bg-black/10'}`}
      onClick={onSquareClick}
    >
      <span className="text-green-600">{value}</span>
    </button>
  );
}
function Board({ xIsNext, squares, onPlay, winningLine }) {
  function handleClick(i) {
    if (calculateWinner(squares)?.winner || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo?.winner;
  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (!squares.includes(null)) {
    status = 'Draw!';
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className="flex flex-col items-center">
      <div className={`text-2xl mb-4 font-semibold ${winner ? 'text-green-600' : 'text-black'}`}>
        {status}
      </div>
      {[0, 1, 2].map(row => (
        <div key={row} className="flex">
          {[0, 1, 2].map(col => {
            const index = row * 3 + col;
            return (
              <Square
                key={index}
                value={squares[index]}
                onSquareClick={() => handleClick(index)}
                isWinningSquare={winningLine?.includes(index)}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      const row = Math.floor((history[move].findIndex((val, i) => val !== history[move - 1]?.[i])) / 3) + 1;
      const col = (history[move].findIndex((val, i) => val !== history[move - 1]?.[i]) % 3) + 1;
      description = `Go to move #${move} (${squares[history[move].findIndex((val, i) => val !== history[move - 1]?.[i])]} at ${row},${col})`;
    } else {
      description = 'Go to game start';
    }
    return (
      <li key={move} className="mb-2">
        <button
          className={`text-blue-600 hover:text-blue-800 ${move === currentMove ? 'font-bold' : ''}`}
          onClick={() => jumpTo(move)}
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="game p-6 bg-white rounded-lg shadow-lg max-w-lg mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6 text-black">Tic-Tac-Toe</h1>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="game-board">
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} winningLine={calculateWinner(currentSquares)?.line} />
        </div>
        <div className="game-info">
          <button
            className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={resetGame}
          >
            Reset Game
          </button>
          <h2 className="text-xl font-semibold mb-2 text-black">Move History</h2>
          <ol className="list-decimal pl-5">{moves}</ol>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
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
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}