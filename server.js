import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";
import methodOverride from "method-override"
import "dotenv/config"
import session from "express-session"
// Controller / Router
import authRouter from "./controllers/auth.js"

const app = express();

//middleware
app.use(morgan("dev"));
app.use(express.urlencoded());
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
}))
app.use((req, res, next)=>{
    console.log(req.session.user);
    next();
})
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

app.use("/auth", authRouter);


//server running on port 3000
app.listen(3000, ()=>{
    console.log("Server running on port 3000");
})