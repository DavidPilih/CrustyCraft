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

async function findUser(req,res){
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



module.exports= {createNewUser};