"use client";

import { useRouter } from "next/navigation";


export default function MenuPage() {
    const router = useRouter();

    return (
        <div className="page-center">
            <div className="mode-buttons">
                <button className="button mode-button" onClick={() => router.push("/game/ia")}>VS IA</button>
                <button className="button mode-button" onClick={() => router.push("/game/local")}>2 joueur locale</button>
                <button className="button mode-button" onClick={() => router.push("/game/lan")}>Not implemented</button>
            </div>
        </div>
    )
}