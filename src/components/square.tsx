type square = {
    value: string | null;
    onSquareClick: () => void;
}

export default function Square({ value, onSquareClick }: square) {
  return (
    <button className={`square ${value==="X" ? "X" : value==="O" ? "O" : "" }`} onClick={onSquareClick}>
        <span className={value ? "pop" : ""}>
            {value}
        </span>
    </button>
  );
}