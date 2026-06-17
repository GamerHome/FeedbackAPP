import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req) {
    try {
        await connectDB();

        const { email, code } = await req.json();

        const user = await User.findOne({email});

        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 },
            );
        }
        
        if (user.verificationCode !== Number(code)) {
            return NextResponse.json(
                { message: "Wrong verification code" },
                { status: 400 },
            );
        }

        user.verified = true;
        user.verificationCode = null;

        await user.save();

        return NextResponse.json(
            { message: "Email verified seccessfully!" },
            { status: 200 },
        );
    } catch (error) {
        console.log(error);

        return NextResponse.json(
            { message: "Server error" },
            { status: 500 },
        )
    }
}