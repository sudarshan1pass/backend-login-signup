

import Signup from "../Model/Signup.js";
import bcrypt from "bcryptjs";
import jwt  from "jsonwebtoken"

   export const signupFeatures = async (req, res) => {
  try {

    const { FullName, email, Phone, role, Password } = req.body;

    if (!FullName || !email || !Phone || !role || !Password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // check email exists
    const user = await Signup.findOne({ email: email });

    if (user) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email"
      });
    }

    // hash password
    const hashedpassword = await bcrypt.hash(Password, 10);

    // save user
    const newdoc = await Signup.create({
      FullName,
      email,
      Phone,
      role,
      Password: hashedpassword
    });

    return res.status(200).json({
      success: true,
      message: "Signup successfully",
      data: newdoc
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Signup failed",
      error: error.message
    });
  }
};

export const LoginFeatures=async(req,res)=>{
    try{
        // get data from  user 

        const {email,Password}=req.body

        if(!email || !Password){
            return res.status(401).json({
                success:false,
                message:"invaild details"
            })
        }
         // user exists or not 

         let  user = await Signup.findOne({email:email})

         if(!user){
            res.status(404).json({
                success:false,
                message:'user  is not exists '
            })
         }



        // comapare password 

        const match = await bcrypt.compare(Password,user.Password)
         if(!match){
            res.status(400).json({
                success:false,
                message:"invaild Password "
            })
         }

         // generate Token 

         let payload={
            email:user.email,
            id:user._id,
            role:user.role
         }

         const token = await jwt.sign(payload,process.env.JWT_SECRET_KEY,{
           expiresIn:"24h"
         }) 
         console.log(token);
         

        user=user.toObject();
        user.Password=undefined;
        
        console.log(typeof(user),user)

        
        
        const options = {
  expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  httpOnly: true
};

   res.cookie("token", token, options).status(200).json({
  success: true,
  token,
  user
});




    }catch(error){
        console.log(error);
        res.status(500).json({
          success:false,
           message:"invaild logging",
            error: error
        })
        
    }
}

