const jwt =require("jsonwebtoken");
require("dotenv").config()

// exports.Auth=(req,res,next)=>{
//     try{
//       const token =req.body.token 
//     //   || req.cookies.tooken || req.header("Auther")
//       console.log("body",token);
     
//       if(!token){
//         return res.status(400).json({
//             success:false,
//             message:"Invalid token ",error
//         })
//       }

//       const decode =jwt.verify(token,process.env.JWT_SECRET_KEY)
//       console.log(decode);
//       req.user=decode

//       next()
      
//     }catch(error){
//         console.log(error);
//         return res.status(500).json({
//             success:false,
//             message:"could't verify user ",
//             error:"something  went worng"
//         })
        
//     }
// }

exports.Auth = (req, res, next) => {
  try {

    const token =
      req.body?.token ||
      req.cookies?.token ||
      req.header("Authorization")?.replace("Bearer ", "");

    console.log("TOKEN:", token); 

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token missing"
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);

    req.user = decode;

    next();

  } catch (error) {
    console.log(error);

    return res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
};

exports.isStudents=(req,res,next)=>{
   try{
    if(req.user.role !="student"){
        return res.status(401).json({
            success:false,
            error:"You are not a student"
        })
    }
    next()
   }catch(error){
    return res.status(500).json({
        message:"Couln't verify user",
        error:"Something went wrong ",error
    })
    
   } 
}

exports.isAdmin=(req,res,next)=>{
   try{
    if(req.user.role !="Admin"){
        return res.status(401).json({
            success:false,
            error:"You are not a student"
        })
    }
    next()
   }catch(error){
    console.log(error);
    return res.status(500).json({
        message:"Couln't verify user",
        error:"Something went wrong ",
    })
    
   } 
}