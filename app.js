const express = require("express");
const app = express();

app.use("/test",(req,res)=>{
    res.send("welcome to devtinder meet the developer");
})

app.listen(3000, ()=>{
    console.log("server started 3000");
});