"use client";

import { ok } from "assert";
import { useState } from "react";
import { json } from "stream/consumers";

export default function LoginForm({Wallet}:{Wallet : string}){
    const[username,SetUsername]=useState("");
    const[password,SetPassword]=useState("");
    const[msg,SetMsg]=useState("");

    async function HandleLogin() {
        const res = await fetch("/api/login",{
        method:"POST",
        body:JSON.stringify({username,password,Wallet}),
        });

        const data = await res.json();

        if(res.ok){
            SetMsg("Login Succesfull");
            localStorage.setItem("sessionUser",username);
            localStorage.setItem("wallet",Wallet);
        }else{
            SetMsg(data.error);
        }
    }
    return(
        <div className="mt-6 border p-4 rounded show w-80">
            <p className="text-center mb-3 font-semibold">Wallet:{Wallet}</p>

            <input className="border p-2 w-full mb-2 rounded" placeholder="Username" value={username} onChange={(e)=> SetUsername(e.target.value)}/>
            <input className="border p-2 w-full mb-2 rounded" placeholder="Password" type="password" value={password} onChange={(e)=>SetPassword(e.target.value)} />

            <button onClick={HandleLogin} className="bg-blue-600 text-white px-4 py-2 w-full rounded">Login</button>
            {msg && <p className="mt-2 text-center">{msg}</p>}
        </div>
    );
}