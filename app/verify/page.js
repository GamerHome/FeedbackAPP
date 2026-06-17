"use client";

import { useState } from 'react';

export default function VerifyPage() {
    const [email, setEmail] = useState("");
    const [code, setCode] = useState("");
    const [message, setMessage] = useState("");

    const handleVerify = async () => {
        const res = await fetch("/api/verify", {
            method: "POST",
            header: {"Content-Type": "application/json",},
            body: JSON.stringify({email, code}),
        });
        const data = await res.json();
        setMessage(data.message);
        if (res.ok) {
            location.href = "/login";
        }
        
    };

    return (
        <div className='main-container'>
            <div className='form-container'>

            
            <h1 className='title'>Verify Email</h1>

            <input type='email'
             placeholder='Enter Email'
             value={email}
             onChange={(e) => setEmail(e.target.value)}
             />
             <input type='number'
             placeholder='Enter Code'
             value={code}
             onChange={(e) => setCode(e.target.value)}
             />
             <p className='error3'>{message}</p>

             <button className='submit-btn' onClick={handleVerify}>
                Verify
             </button>

             
             </div>
        </div>
    )
}