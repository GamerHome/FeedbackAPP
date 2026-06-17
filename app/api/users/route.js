import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import mongoose from "mongoose";
import Feedback from "@/models/Feedback"


export async function POST(req) {
  await connectDB();
  try {

  
  const { name, message, userId } = await req.json();
  if (!userId) {
    return NextResponse.json(
      { error: "Sign in first!" },
      { status: 400 }
    )
  }
  const newFeedback = await Feedback.create({name, message, userId});
  console.log(newFeedback);
  return NextResponse.json(newFeedback);
  } catch (error) {
    console.log("The error is there", error);
    
  }
  
}

export async function GET(req){
  await connectDB();

  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  const feedbacks = await Feedback.find({ userId });
  console.log(req.url);
  console.log(userId);
  console.log("GET HIT");
  console.log(feedbacks);
  return NextResponse.json(feedbacks);
  
}

export async function DELETE(req) {
  await connectDB();
  const {id, userId} = await req.json();
  const feedback = await Feedback.findById(id);
  

  if (!feedback) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }
  console.log(userId);
    console.log(id);
    console.log(feedback.id);
    console.log(feedback);

  if (userId !== userId) {
    
    return NextResponse.json({ message: "Not allowed" }, { status: 403 })
  }

  await Feedback.findByIdAndDelete(id);
 

  return NextResponse.json({message: "Deleted"});
  

}