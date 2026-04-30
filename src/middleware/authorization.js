const jwt = require("jsonwebtoken")
const user = require("../models/user")
const authorization =async (req,res,next)=>{
try{const token = req.cookies.usercookie
    if(!token){
        return res.status(404).json({
            "message":"pls login again"
        })
    }
    const decoded=jwt.verify(token,"myprivatekey")
    const finduser=await user.findById(decoded._id)
    if(!finduser){
        return res.json({"message":"invalidID try agin later"})
    }
    req.user=finduser // connevention is req.user not the syntax or rule we can use req.abc also 
    next()}
    catch(err){
        res.status(404).json({"message":err.message})
    }
}

module.exports=authorization