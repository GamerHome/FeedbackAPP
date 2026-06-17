import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import mongoose from "mongoose";
import Feedback from "@/models/Feedback"
import User from "@/models/User";
import bcrypt from 'bcryptjs';

export async function POST(req) {
    try {
     await connectDB();
    const { email, password } = await req.json();
    const user = await User.findOne({ email });
    if (!user) {
        return NextResponse.json({ message: "User doesn't exist" }, { status: 404 });
    };

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return NextResponse.json({ message: "Wrong password" }, { status: 401 });
    };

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
    if (user.verified = false) {
        return NextResponse.json(
            { message: "Please verify your email first!" },
            { status: 400 },
        )
    }
    
    return NextResponse.json({ success: true, user });
    
    } catch (error) {
        console.log("IS WORKING:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
}