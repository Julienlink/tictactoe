import Square from "./square";
import { calculateWinner } from "../scripts/functions";

type board = {
    xIsNext: boolean;
    squares: (string | null)[];
    onPlay: (squares: (string | null)[]) => void;
    started: boolean;
}

export default function Board({ xIsNext, squares, onPlay ,started}: board) {
  
  function handleClick(i: number) {
    if(!started) return;
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }
  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else if(winner ==="draw"){
    status = "Match nul"
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }
  return (
    <>
      <div className="status">{status}</div>
      {[0,1,2].map((row) =>(
        <div key={row} className="board-row">
          {[0,1,2].map((col) => {
            const index = row * 3 + col;
            return (
              <Square key={index} value={squares[index]} onSquareClick={() => handleClick(index)}/>
            );
          })}
        </div>
      ))}
    </>
  );
}