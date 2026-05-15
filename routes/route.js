const express = require("express")
const userControler = require("../controlers/userControler")
const app = express()

app.route("/")
.get((req, res)=>{
    res.render("./index")
}).post((req,res)=>{
createNewUser();
})

module.exports = app;