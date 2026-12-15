// console.log("starting a new project !")
const express = require("express")
const app = express();
app.use((req,res)=>{
    res.send("Hello from server.................!")
})
app.listen((3000),()=>{console.log("your server is running at port 3000")});