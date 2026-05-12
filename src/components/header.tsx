"use client";
import { useUser } from "../context/UserContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NavBar(){
    const router = useRouter();
    const {user, setUser} = useUser();

    useEffect(() => {
        const savedUser = sessionStorage.getItem("player1");
    
        if (savedUser) {
          setUser(savedUser);
        }
      }, [setUser]);
return(
    <nav className="navbar">
    <div className="nav-left">
        <button className="button" onClick={() =>router.push("/")}>Accueil</button>
        <button className="button" onClick={() =>router.push("/menu")}>Gamemode</button>
    </div>

    <div className="nav-right">
        <h2>Bonjour {user}</h2>
    </div>
    </nav>
)
}