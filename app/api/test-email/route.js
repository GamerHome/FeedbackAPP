import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
    try {
        const data = await resend.emails.send({
            from: "onboarding@resend.dev",
            to: "hbkoyarkurd2343@gmail.com",
            subject: "Test Email",
            html: "<h1>Hello Koyar</h1>",
        });
        return NextResponse.json(data);
    } catch (error) {
        console.log(error);

        return NextResponse.json(
            { message: "Failed to send email" },
            { status: 500 }
        );
    }
}