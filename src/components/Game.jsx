import { useState } from 'react';
import Board from './Board.jsx';

export default function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  function handlePlay(nextSquares) {
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function restart() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <main className="game">
      <h1>Tic-Tac-Toe</h1>
      <Board xIsNext={xIsNext} squares={squares} onPlay={handlePlay} />
      <button className="restart" onClick={restart}>Reiniciar jogo</button>
    </main>
  );
}