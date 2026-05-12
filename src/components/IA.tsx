export const difficulties = ["easy", "medium", "hard"] as const;
export type Difficulty = typeof difficulties[number];
import { getRandom, getMediumMove, getBest } from "../scripts/ai";


export function IAMove(squares : (string | null)[] , difficulty : Difficulty): number{
    switch(difficulty){
        case "easy":
            return getRandom(squares) ;
        case "medium":
            return getMediumMove(squares);
        case "hard":
            return getBest(squares);
        default:
            return getRandom(squares);
    }
};






