const express = require("express")
const app = express()

app.route("/")
.get((req, res)=>{
    res.render("./index")
})

module.exports = app;