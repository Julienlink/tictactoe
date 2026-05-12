"use client";


import { error } from "console";
import { createContext, useContext, useState, ReactNode } from "react";

type UserContextType = {
    user: string;
    setUser: (value: string ) => void
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({children}: {children: ReactNode}){
    const [user, setUser] = useState("");

    return (
        <UserContext.Provider value={{user,setUser}}>
            {children}
        </UserContext.Provider>
    )
}

export function useUser() {
    const context = useContext(UserContext);

    if(!context) {
        throw new Error("useUser must be used in UserProvider")
    }

    return context; 
}