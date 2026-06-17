"use client";
import { useState } from "react";

export default function register(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async () => {
       const res = await fetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password }),
       });
       const data = await res.json();
       console.log(data.message);
       setMessage(data.message);
       if (!data.message) {
         window.location.href = "/verify";
       }
       
       
       
    };




    return <div className="main-container">
       <div className="form-container">
        <h1 className="title">Feedb<span className="spn1">a</span>ck</h1>
      <input
      placeholder="email"
      onChange={(e) => setEmail(e.target.value)}
      
      />
      <input
      type="password"
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
      />
      <a href="/login" className="suggestion-txt2">Have account?</a>
      <p className="error-message">{message}</p>
      <button onClick={handleRegister} className="submit-btn">Send</button>
       </div>
    </div>
}