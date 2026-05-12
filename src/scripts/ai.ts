import { calculateWinner, lines } from "./functions";


//function to calculate the best possible move
function minimax(squares: (string | null)[], depth: number, isMaximizing: boolean):number{
    const result = calculateWinner(squares);

    if(result === "O") return 10 - depth;
    if(result === "X") return depth - 10;
    if(result === "draw") return 0;

    if(isMaximizing){
        let bestScore = -Infinity;

        for(let i = 0;i< squares.length;i++){
            if (squares[i] === null) {
                squares[i] = "O";
                const score = minimax(squares, depth + 1, false);
                squares[i] = null;

                bestScore = Math.max(score, bestScore);
            }
        }       
        return bestScore;
    } else{
        let bestScore = Infinity;
        for(let i = 0;i<squares.length;i++){
            if (squares[i] === null) {
                squares[i] = "X";
                const score = minimax(squares, depth + 1, true);
                squares[i] = null;

                bestScore = Math.min(score, bestScore);
            }
        }

        return bestScore;
    }
}


//ALL OF THE AI DIFFICULTIES

//function for hard difficulty using minimax algorithm
export function getBest(squares: (string | null)[]){
    let bestScore = -Infinity;
    let move = -1;

    for(let i = 0; i < squares.length;i++){
        if (squares[i] === null) {
            squares[i] = "O";

            const score = minimax(squares, 0, false);

            squares[i] = null;

            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }

    return move;
}


//function for easy difficulty, all moves are random
export function getRandom(squares: (string | null)[]) {
    //récupere la liste des case libre
    const empty = squares.map((val, i) => (val === null ? i : null)).filter((v) => v !== null) as number[];
    //parmis les cases libre, en choisi une aléatoire
    return empty[Math.floor(Math.random() * empty.length)];
}


//function for medium difficulty, will chose to oppose the player or play random
export function getMediumMove(squares: (string | null)[]) {
  //gagne si il peut
  const winMove = findWinningMove(squares,"O");
  if(winMove !== -1){
    return winMove;
  }
  //bloque le joueur sinon
  const blockMove = findWinningMove(squares,"X");
  if(blockMove !== -1){
    return blockMove;
  }
  //joue aléatoirement en attendant
  return getRandom(squares);
}

function findWinningMove(squares: (string | null)[], player: "X" | "O"): number {
  
  for (const [a,b,c] of lines) {
    const line = [squares[a], squares[b], squares[c]];

    const countPlayer = line.filter(v => v === player).length;
    const countEmpty = line.filter(v => v === null).length;

    if (countPlayer === 2 && countEmpty === 1) {
      if (squares[a] === null) return a;
      if (squares[b] === null) return b;
      if (squares[c] === null) return c;
    }
  }

  return -1;
}
