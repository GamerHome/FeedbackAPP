"use client";
import { useState } from "react";
export default function Login(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const handleLogin = async () => {
       const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
      "Content-Type": "application/json",
    },
        body: JSON.stringify({ email, password })
       });
       const data = await res.json();
       console.log(data.message);
       setMessage(data.message);
       localStorage.setItem("userId", data.user._id);
       console.log("data:", data);
       console.log("Data ID:", data.user._id);
       

       


       

       window.location.href = "/";

    };

    const checkId = async () => {
      const userId = localStorage.getItem("userId");
        console.log("Saved:", userId);
        if (!userId) {
          window.alert("The user is not logged in, Sign in first!");
        }
    }


    const handleLogout = () => {
      const userId = localStorage.getItem("userId");
      localStorage.removeItem("userId");
      if (!userId){
        window.alert("You don't have account!");
      }
      location.reload();
      
    }
    const handleSuggestion = () => {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        window.alert("User is not logged in!");
      }
      window.location.href = "/";
    }

    return <div className="main-container">
      <button onClick={handleLogout} className="logout-btn">Logout</button>
      <button onClick={checkId} className="check-btn2">Check</button>
       <div className="form-container">
        <h1 className="title">Feedb<span className="spn1">a</span>ck</h1>
        <div className="inputs1">
      <input
      placeholder="email"
      onChange={(e) => setEmail(e.target.value)}
      
      />
      <input
      type="password"
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
      />
        </div>

      
      <a href="/register" className="suggestion-txt">Don't have account?</a>
      <a href="" className="suggestion-txt3" onClick={handleSuggestion}>Already logged in?</a>
      <a href="/forgot-password" className="suggestion-txt">Forgot password</a>
      

      <p className="error-message">{message}</p>
      <div>
        <button onClick={handleLogin} className="submit-btn">Send</button>
      </div>
      
       </div>
    </div>
}