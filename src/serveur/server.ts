import { Server, Socket } from "socket.io";
import { createServer } from "http";
import { data } from "react-router-dom";


let waitingPlayer: Socket | null = null;

export function initSocket(server: any){
    const io = new Server(server, {
        cors: {
            origin: "*",
        },
    });
    //waitingPlayer est joueur 1 et socket joueur 2
    io.on("connection", socket =>{
        socket.on("quick-play", ()=>{
            if(waitingPlayer){
                const roomID = `room-${waitingPlayer.id}-${socket.id}`;
                //lie les joueurs sur la room
                socket.join(roomID);
                waitingPlayer.join(roomID);

                socket.to(roomID).emit("move",data);

                //dit aux joueurs que le match est trouver
                waitingPlayer.emit("match-found",{
                    roomID,
                    symbol:"X",
                    turn: true
                });
                socket.emit("match-found", {
                    roomID,
                    symbol:"O",
                    turn: false
                });

                waitingPlayer = null;
            } else{
                waitingPlayer = socket;
                socket.emit("waiting");
            }
        });

        socket.on("disconnect", () => {
            if (waitingPlayer?.id === socket.id) {
                waitingPlayer = null;
            }
        });
    });
}