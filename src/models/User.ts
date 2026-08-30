import mongoose, { Schema } from "mongoose";


interface IUser {
    handler: string
    name: string
    email: string
    password: string
}
const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    handler: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    }

})

const User = mongoose.model<IUser>('User', userSchema)
export default User

