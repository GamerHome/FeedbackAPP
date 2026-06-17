import mongoose from "mongoose";

const FeedbackSchema = new mongoose.Schema({
    name: String,
    message: String,
    userId: String,
})

export default mongoose.models.Feedback ||
mongoose.model("Feedback", FeedbackSchema);