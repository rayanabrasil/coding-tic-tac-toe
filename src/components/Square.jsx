// Uma casa do tabuleiro. Recebe o valor e a função de clique por props.
export default function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}
