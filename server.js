import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";
import methodOverride from "method-override"
import "dotenv/config"
const app = express();

//middleware
app.use(morgan("dev"));
app.use(express.urlencoded());
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.use(express.static("public"));

const connect = async ()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Successfully connected to Database");
    } catch (error) {
        
    }
}

connect();


//routes
app.get("/", async(req, res)=>{
    res.render("index")
})


//server running on port 3000
app.listen(3000, ()=>{
    console.log("Server running on port 3000");
})