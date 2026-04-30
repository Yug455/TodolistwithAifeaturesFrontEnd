const bcrypt=require("bcrypt")
const user = require("../models/user")
const jwt = require("jsonwebtoken")
const signup =async(req,res)=>{
   try{ 
    const {name,emailID,password} = req.body
    const passwordhash =await bcrypt.hash(password,10)

    const addeduser= new user({
        name,
        emailID,
        password:passwordhash
    })
    await addeduser.save()
   
    console.log(addeduser)
      res.status(200).json({
    "message":"user saved succesfully",
    "user":addeduser
   })}
   catch(err){
    res.status(400).json({
        error:err.message
    })
   }
}
const login = async(req,res)=>{
    const {emailID,password} = req.body
    const userr =await user.findOne({emailID})
    if(!userr){
       return res.status(401).json({
            message:"email id not exsist"
        })
    }
    const ispassword =await bcrypt.compare(password,userr.password) // 1 user given 2 db given
    if(!ispassword){
        return res.status(401).json({
            "message":"invalid password"
        })
    }
    const token = jwt.sign({_id:userr._id},"myprivatekey",{expiresIn:"1h"})
    res.cookie("usercookie",token)
    res.status(200).json({
        "message":"user loggined succesfully"
    })
    console.log(userr)
}

module.exports = {
    signup,
    login
}