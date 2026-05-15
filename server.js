const { setServers } = require("node:dns");

setServers(["1.1.1.1", "8.8.8.8"]);

const express = require("express")
const routes = require("./routes/route")
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require("dotenv")
dotenv.config();

const uri = `mongodb+srv://${process.env.mongoDBUsername}:${process.env.mongoDBPassword}@cluster0.tzu2fq7.mongodb.net/?appName=Cluster0`;


mongoose.connect(uri)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const app = express();
app.set("view engine", "ejs")
app.use(express.static(path.join(__dirname, 'public')));
app.listen(3000, ()=>{
console.log("listening on port 3000")
})

app.get("/", (req, res, next)=>{
    next()
})

app.use("/", routes);

console.log("jutri")
