const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
// add user through post
const user = require("../models/user")
//getiing user get method
const getuser=async(req,res)=>{
    const {_id} = req.user
    const userfind= await user.findById(_id,{name:1})
   if(!userfind){
    return res.send("<h1>sorry not able to find any user</h1>")
   }
   res.status(200).json({
    "message":"user send succesfully",
    "userdata": userfind
   })
}
// update user 
const updateuser=async(req,res)=>{
 try {const allowedfields= ["name"]
    const {_id} = req.user
    const userupdatefield=Object.keys(req.body)
    if(!mongoose.Types.ObjectId.isValid(_id)){
      return res.send("the id given is not valid")
    }
    if (userupdatefield.length==0) {
    return res.send("user not found");
  }
   const isvalid=userupdatefield.every(field=>allowedfields.includes(field))
  if(!isvalid){
    return res.send("field out from changable field")
  }
//   await user.findByIdAndUpdate(_id,{$set:{name:req.body.name,emailID:req.body.emailID}},{new:true,runValidators:true})

  const userfind = await user.findById(_id)
  if(req.body.name){
    userfind.name = req.body.name
  }
  await userfind.save()
  res.json({"message": "user updated succesfully"})
}catch(err){
  res.send(err.message)
}
}
const updateuserpassword = async(req,res)=>{
   const old_password = req.body.password 
   const new_password = req.body.newpassword
   if(!old_password || !new_password){
   return res.status(400).json({message:"fields cannot left empty"})
   }
    const userr =await user.findById(req.user._id)
    if(!userr){
     return res.status(404).json({message:"no user found"})
    }
   const istrue = await bcrypt.compare(old_password,userr.password)

   if(!istrue){
    return res.status(400).json({message:"this is not a valid password"})
   }
   if(istrue){
    const ToBeSavedPassword =await bcrypt.hash(new_password,10)
    userr.password = ToBeSavedPassword
    await userr.save()
   }
   res.json({message : "password changed succesfully"})
}
const deleteuser=async(req,res)=>{
 try{   const {_id} =req.user
    if(!mongoose.Types.ObjectId.isValid(_id)){
      return res.status(404).send("not a valid userid")
    }
   const deleteduser= await user.findByIdAndDelete(_id)
   if(!deleteduser){
    return res.status(404).send("could not find the user")
   }
   res.clearCookie("usercookie")
   res.json({
    "message":"user deleted succesfully",
    "userdeleted":deleteduser
   })}
   catch(err){
    res.send(err.message)
   }
}

module.exports={
  getuser,
  updateuser,
  deleteuser,
  updateuserpassword,
}