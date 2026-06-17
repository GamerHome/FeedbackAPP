"use client";

import { useState } from 'react';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    

    const handleSubmit = async () => {
        console.log("BUTTON CLICKED");
        console.log(email);
        await fetch("/api/forgot-password", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ email }),
        });
        window.location.href = "/reset-password";
    }

    return (<div className='main-container'>
    <div className="form-container">
        <h1 className="title">Forgot password</h1>
        <input
             placeholder='Enter Email'
             value={email}
             onChange={(e) => setEmail(e.target.value)}
        />
        <button className="submit-btn" onClick={handleSubmit}>Send Code</button>

    </div>
    </div>);
}