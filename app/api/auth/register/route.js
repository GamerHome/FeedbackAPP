import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import mongoose from "mongoose";
import Feedback from "@/models/Feedback"
import User from "@/models/User";
import bcrypt from 'bcryptjs';

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
    try {
    await connectDB();
    const { password, email } = await req.json();
    const generatedCode = Math.floor(100000 + Math.random() * 900000);
    const hashedPass = await bcrypt.hash(password, 10);
    if (!email || !password) {
        return NextResponse.json(
            { message: "Email and password required" },
            { status: 400 }
        );
    }
    if (password.length < 8) {
    return NextResponse.json(
        { message: "Password must be at least 8 characters long." },
        { status: 400 }
        );
    }
    if (!email.includes('@gmail.com') && !email.includes('@outlook.com') && !email.includes('@yahoo.com')) {
        return NextResponse.json(
        { message: "The email must contain @gmail.com, @outlook.com, @yahoo.com!" },
        { status: 400 }
        );
    }
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
       return NextResponse.json(
        { message: "Are u trying to trick us? another account exist with that email you can't make duplicate accounts!" },
        { status: 400 }
       );
    }
    const newUser = await User.create({
        email,
        password: hashedPass,
        verified: false,
        verificationCode: generatedCode,
    });
    console.log("CREATED USER:", newUser);

    const data = await resend.emails.send({
            from: "onboarding@resend.dev",
            to: `${email}`,
            subject: "Email verification",
            html: `<h1>Your verification code is: ${generatedCode}</h1>`,
        });

    return NextResponse.json({
        user: newUser,
        emailData: data,
    });
    } catch (error) {
        console.log("REGISTER ERROR:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
    
}