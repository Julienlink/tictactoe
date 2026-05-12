"use client";

import { useRouter } from "next/navigation";
import { useUser } from "../context/UserContext";
import { useState, useEffect } from "react";

export default function Home() {
  const {user, setUser} = useUser();
  const [tempUser, setTempUser] = useState("");
  const router = useRouter();

   useEffect(() => {
    const savedUser = sessionStorage.getItem("player1");

    if (savedUser) {
      setTempUser(savedUser);
      setUser(savedUser);
    }
  }, [setUser]);

  useEffect(() => {
  sessionStorage.setItem("player1", user);
}, [user]);

  function validate(){
    if(tempUser.trim().length < 1){
      alert("Pseudo trop court");
      return;
    }

    sessionStorage.setItem("player1",tempUser);
    setUser(tempUser);
    
    router.push("/menu");
  }

  return (
    <div className="page-center">
      <div className="username-container">
        <input type="text" className="username-input" value={tempUser} onChange={(e) => setTempUser(e.target.value)}/>
        <button className="button" onClick={validate}>Valider</button>
      </div>  
    </div>
  );
}
