import mongoose from "mongoose";
import { type } from "os";

const user =new mongoose.Schema({
    email : {type: String, required: true, unique: true},
    username: {type: String, required: true, unique: true},
    password: {type: String, required: true}
})

const USER =  mongoose.model("User", user)
export default USER;