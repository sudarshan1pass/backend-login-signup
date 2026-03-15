const express =require("express")
const  router=express.Router()
const { signupFeatures,LoginFeatures } = require("../controller/signup")
const { isAdmin,Auth,isStudents } = require("../MIddleware/Auth")


  router.post("/signup",signupFeatures) 
   router.post("/LoginAccount",LoginFeatures) 

   router.get("/student",Auth,isStudents,(req,res)=>{
     return res. status(200).json({
       success:true,
       message:"Welcome to the Student Account",
       user: req.user
     })
   })

     router.get("/Admin",Auth,isAdmin,(req,res)=>{
     return res. status(200).json({
       success:true,
       message:"Welcome to the Admin Account",
       user: req.user
     })
   })

  module.exports=router