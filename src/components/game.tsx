"use client";

import { useEffect, useState } from "react";
import { Difficulty, IAMove } from "../components/IA";
import { calculateWinner } from "../scripts/functions";
import { useUser } from "../context/UserContext";
import {io} from "socket.io-client"
import Board from "./board";


type Gamegamemode = "local" | "ai" | "lan";

type GameProps = {
  gamemode: Gamegamemode;
};
const socket = io("http://192.168.1.42:3000")

export default function Game({gamemode}:GameProps) {
//cran d'arret pour empecher de joué pendant le tour de l'ia
  const [stop,setStop] = useState(false);
// récupère la difficulté de l'IA
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
//état de la partie pour gestion du lancement
  const [started, setStarted] = useState(false);
//systeme de score
  const [score, setScore] = useState({X: 0, O: 0});
  
//gestion du tableau
  const [history, setHistory] = useState([Array(9).fill(null)]);

//gestion des actions
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  const {user} = useUser();
//gestion LAN
  const [roomID, setRoomID] = useState(null);
  const [mySymbol, setSymbol] = useState<"X" | "O">("X");
  const [isMyTurn, setIsMyTurn] = useState(false);
  
  function quickplay(){
    socket.emit("quick-play");
  }

  useEffect(() => {

  socket.on("match-found", (data) => {
    setRoomID(data.roomID);
    setSymbol(data.symbol);
    setIsMyTurn(data.turn);
    setStarted(true);
  });

  socket.on("move", (data) => {
    const { index, symbol } = data;

    setHistory(prev => {
      const board = prev[prev.length - 1].slice();
      board[index] = symbol;

      const newHist = [...prev, board];
      setCurrentMove(newHist.length - 1);

      const result = calculateWinner(board);
      if (result) setStarted(false);

      return newHist;
    });

    setIsMyTurn(true);
  });

  return () => {
    socket.off("match-found");
    socket.off("move");
  };

}, []);

  function playIA(baseSquare, baseHist, ){
    const aiMove = IAMove(baseSquare,difficulty);

        const aiSquares = baseSquare.slice();
        aiSquares[aiMove] = "O";
        //joue le coup de l'IA
        const newHisto = [...baseHist, aiSquares];
        setHistory(newHisto);
        setCurrentMove(newHisto.length -1);

        //regarde si l'IA gagne
        const aiResult = calculateWinner(aiSquares);
        if(aiResult){
            setStarted(false);
            if(aiResult === "O"){
                setScore(prev =>({...prev, O: prev.O + 1}));
            }
        }
    setStop(false);
    }


  function handlePlay(nextSquares) {

    if(gamemode === "lan") {
      if(!isMyTurn) return;
      const index = nextSquares.findIndex((v,i) => currentSquares[i] !==v);
      socket.emit("move",{
        roomID,
        index,
        symbol: mySymbol,
      });
      return;
    }

    if(!stop){
      const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];

      setHistory(nextHistory);
      setCurrentMove(nextHistory.length - 1);

      //Regarde si le joueur a gagné
      const result = calculateWinner(nextSquares);

      if(result){
        setStarted(false);
        if(result === "X" || result === "O"){
            setScore(prev =>({
                ...prev,
                [result]: prev[result] + 1
            }));
        }
        return;
      }
      //Si IA active, fait joué l'IA
      if(gamemode === "ai"){
        setStop(true)
        setTimeout(()=>{
            playIA(nextSquares,nextHistory);
        },300)
        
      }
    }
  }
  const gameState = !started ? <button onClick={() =>{setStarted(true); setCurrentMove(0);}}>{"Game Start"}</button> : <h3>game started</h3>;
  if(gamemode==="lan"){
    return <div>
      <h1>Function not implemented</h1>
    </div>
  }


  return (
    <div className="game">
      <div className="game-board">
        <div className="controls">
            {gamemode === "ai" && (<select className="select" value={difficulty} disabled={started} onChange={(e) => {setDifficulty(e.target.value); setScore({X:0,O:0})}}>
                <option value="easy">easy</option>
                <option value="medium">medium</option>
                <option value="hard">hard</option>
            </select>)}
        </div>
        {gameState}
        <div className="score">
            {user} VS {gamemode === "ai" ? "AI" : gamemode === "local" ? "Player 2" : "Opponent"} = {score.X} : {score.O}
        </div>

        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} started={started}/>
      </div>
    </div>
  );
}


