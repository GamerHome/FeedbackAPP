import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
    await connectDB();

    const { email } = await req.json();
    if (!email) {
        return NextResponse.json(
            { message: "Enter email first!" },
            { status: 400 },
        )
    }
    const user = await User.findOne({email});
    if (!user) {
        return NextResponse.json(
            { message: "User not found!" },
            { status: 404 },
        );
    }
    const generatedCode = Math.floor(100000 + Math.random() * 900000);
    user.resetPasswordCode = generatedCode;
    await user.save();

        const data = await resend.emails.send({
            from: "onboarding@resend.dev",
            to: `${email}`,
            subject: "Forgot password",
            html: `<h1>Your code is: ${generatedCode}</h1>`,
        });
    return NextResponse.json({data, resetPasswordCode: generatedCode});
    
}