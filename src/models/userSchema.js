import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required :[true,'username is required'],
        trim: true,
        minLength: [3, "Username must be at least 3 characters"],
    },
    email: {
        type: String,
        unique: true,
        required: [true,'email is required'],
        trim: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']

    },
    password: {
        type: String,
        required: [true,'password is required'],
        minLength: [6, "password should be atleast 6 characters"]
    }


}, {
    timestamps: true
}
)

const User = mongoose.model("user", userSchema)

export default User