import Square from './Square.jsx';
import { calculateWinner } from '../calculateWinner.js';

export default function Board({ xIsNext, squares, onPlay }) {
  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(Boolean);

  function handleClick(index) {
    // Bloqueia casa ocupada e jogadas depois de uma vitória
    if (winner || squares[index]) {
      return;
    }
    const nextSquares = squares.slice(); // cópia (imutabilidade)
    nextSquares[index] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  let status;
  if (winner) {
    status = 'Vencedor: ' + winner;
  } else if (isDraw) {
    status = 'Empate!';
  } else {
    status = 'Próximo jogador: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <>
      <p className="status">{status}</p>
      <div className="board">
        {squares.map((value, index) => (
          <Square key={index} value={value} onSquareClick={() => handleClick(index)} />
        ))}
      </div>
    </>
  );
}
