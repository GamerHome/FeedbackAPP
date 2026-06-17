"use client";

import { useState } from 'react';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [code, setCode] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [errors, setErrors] = useState("");
    

    const handleSubmit = async () => {
        const res = await fetch("/api/reset-password", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ email, code, newPassword }),
        });
        const data = await res.json();
        console.log(data.message);
        setErrors(data.message);
        if (data.status = 200) {
            window.location.href = "/login";
        }

        
        
    }

    return (<div className='main-container'>
    <div className="form-container">
        <h1 className="title">Reset password</h1>
        <input
             placeholder='Enter Email'
             value={email}
             onChange={(e) => setEmail(e.target.value)}
        />
        <input
             placeholder='Enter Code'
             value={code}
             onChange={(e) => setCode(e.target.value)}
        />
        <input
             placeholder='Enter New Password'
             type='password'
             value={newPassword}
             onChange={(e) => setNewPassword(e.target.value)}
        />
        <p className="error-message">{errors}</p>
        <button className="submit-btn" onClick={handleSubmit}>Reset Password</button>

    </div>
    </div>);
}