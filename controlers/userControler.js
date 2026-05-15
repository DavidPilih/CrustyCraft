const User = require("../models/user")

async function createNewUser(){
    const newUser = new User({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    })
console.log("new user");

    await newUser.save();
    
    res.send("new user created");
}