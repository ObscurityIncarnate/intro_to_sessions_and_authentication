//allow to handle the routing for the authentication
import express from "express";
import USER from "../models/user.js";
import bcrypt from  "bcrypt"

const router = express.Router();

// GET/auth/sign-up
router.get("/sign-up", (req, res)=>{
 res.render("auth/sign-up.ejs")
});
//POST/auth/
router.post("/sign-up", async (req,res)=>{
    const username =  req.body.username;
    const email = req.body.email;
    const password = req.body.password;
    if(password == req.body.requestPassword) return res.status(400).send("Passwords do not quite match.");
    console.log("Request body", req.body);
    const usernameInDatabase = await USER.findOne({username: username})
    if(usernameInDatabase) return res.status(400).send("Username already taken");
    const emailInDatabase = await USER.findOne({email: email})
    if(emailInDatabase) return res.status(400).send("Username already taken");
    
    req.body.password =  bcrypt.hashSync(password,  12);
    console.log(req.body);
    const createdUser = USER.create(req.body);
})

router.get("/sign-in", async(req, res)=>{
    res.render("auth/sign-in.ejs");
})
router.post("/sign-in", async(req, res)=>{
    const username =  req.body.username;
    try {
        console.log("existing user", username);
        const existingUser = await USER.findOne({username:username});
        console.log("existing user", !!existingUser);
        if(!existingUser){res.status(401).send("Username not found")};
        if(!bcrypt.compareSync(req.body.password, existingUser.password)){
            res.status(401).send("Incorrect Password.");
        }

        req.session.user={
            _id: existingUser._id,
            username:existingUser.username
        }
        console.log("req session", req.session)
        res.redirect("/")
    } catch (error) {
        
    }
})
export default router; 