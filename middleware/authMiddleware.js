const jwt = require("jsonwebtoken");
const ApiError = require("../utils/ApiError");
const protect=(req,res ,next)=>{
    const authHeader= req.headers.authorization;
    if(!authHeader || authHeader.split(" ")[0]!="Bearer"){
        return next(new ApiError(401,"Authentication Required"));
    };
    const token = authHeader.split(" ")[1];
   try{ 
    const decoded = jwt.verify(token ,process.env.JWT_SECRET);
     req.user = decoded;//"Take this authenticated user's information and attach it to the request object so that the rest of the request pipeline can access it."
next();



   }
   catch(error){
     next(new ApiError(401,"Invalid or Expired Token "));
   }

   
//     {
//     userId: "64abc123...",
//     iat: 1755670000,
//     exp: 1755673600
// }
// decoded
//    ↓
// information extracted from the JWT


// jwt.verify()
//     ↓
// valid JWT → returns decoded payload
// invalid JWT → throws an error


};
module.exports=protect;