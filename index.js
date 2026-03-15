const express = require("express");
const  cookieParser =require ("cookie-parser")

require("dotenv").config();

const Port = process.env.PORT || 3000

const app = express();

// middleware
app.use(express.json());
app.use(cookieParser()); 



const {connectDB}=require("./config/database")
connectDB()

// router

const authrouter= require("./router/routes")


app.use("/api/v1", authrouter);

app.get((req,res)=>{
    res.send("Hello welcome to auth app")
})

// server start
app.listen(Port, () => {
    console.log(`Server started at http://localhost:${Port} `);
});