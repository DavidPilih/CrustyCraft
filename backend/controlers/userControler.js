const User = require("../models/user")

async function createNewUser(req,res){
    console.log(req.body)
    const newUser = new User({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    })
console.log("new user");
    await newUser.save();
    res.send("new user created");
}

async function showAllUsers(req, res){
    try{
        console.log("show users called");
        const users = await User.find();
        res.json(users);
    }catch{
        res.send("error showing all users");
    }
}



module.exports= {createNewUser, showAllUsers};