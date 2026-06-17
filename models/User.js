import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    email: String,
    password: String,
    userId: String,
    verified: Boolean,
    verificationCode: Number,
    resetPasswordCode: Number,
});

export default mongoose.models.User ||
mongoose.model("User", UserSchema);