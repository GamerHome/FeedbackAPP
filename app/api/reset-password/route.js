import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { Resend } from "resend";
import bcrypt from "bcryptjs";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
    await connectDB();

    const { email, code, newPassword } = await req.json();
    const user = await User.findOne({email});



    if (!user) {
        return NextResponse.json(
            { message: "User not found!" },
            { status: 404 },
        );
    }

    if (user.resetPasswordCode !== Number(code) ) {
        return NextResponse.json(
            { message: "Wrong code!" },
            { status: 400 },
        );
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetPasswordCode = null;
    await user.save();
    return NextResponse.json({ message: "Password changed seccesfully!" }, { status: 200 });
}