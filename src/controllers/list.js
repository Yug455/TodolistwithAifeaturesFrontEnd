const { default: mongoose } = require("mongoose")
const list = require("../models/lists")
const { findById } = require("../models/user")

const addlist =async (req,res)=>{
    if(!req.user){
       return res.status(401).json({
            message:"pls login agin"
        })
    }
     if(!req.body.body || !req.body.title){
    res.status(401).json({message:"body cannot be empty"})
  }
 try{ const li =await list.create({
    title:req.body.title,
    body:req.body.body,
    user:req.user._id
  })
  res.status(200).json({
    message:"task created succesfully",
    li
  })}
  catch(err){
    res.status(401).json({
        error:err.message
    })
  }
}
const getlist=async(req,res)=>{
 try{    const AllListOfUser = await list.find({user:req.user._id})
     if(AllListOfUser.length <=0){
        return res.status(404).json({
            message:"no task found"
        })
     } 
     res.json({
       message:"all list found succesfully",
       AllListOfUser
     })}catch(err){
        res.status(500).json({
            error:err.message
        })
     }
}
const UpdateList=async(req,res)=>{
   try{ const listID = req.params.id
    if(!mongoose.Types.ObjectId.isValid(listID)){
        return res.status(400).json({
            error:"invalid listID"
        })
    }
    const allowedFields = ["title","body"]
   const ToBeUpdated= Object.keys(req.body)
   const isvalid = ToBeUpdated.every(field=>
    allowedFields.includes(field))
   if(!isvalid){
    return res.status(400).json({
        message : "invalid field name"
    })
   }
   const OneList = await list.findOne({
    _id:listID,
    user:req.user._id
   })
   if(!OneList){
    return res.status(404).json({
        message:"list not found"
    })
   }
   if(req.body.title !== undefined){
     OneList.title = req.body.title
   }
   if(req.body.body !== undefined){
    OneList.body = req.body.body
   }
   await OneList.save();
   res.json({
    message:"field updated succesfully",
    data:OneList
   })}catch(err){
        res.status(500).json({
            error: err.message
    })
   }
}
const DeleteList = async(req,res)=>{
    try{const ListID = req.params.id
    if(!mongoose.Types.ObjectId.isValid(ListID)){
      return  res.status(400).json({
            message:"invalid"
        })
    }
    const findlist = await list.findOneAndDelete({_id:ListID,user:req.user._id})
    if(!findlist){
        return res.status(404).json({
            message : "task not found"
        })
    }
    res.json({
        message:"task deleted succesfully",
        data:findlist
    })}catch(err){
        res.status(500).json({
            error:err.message
        })
    }
}

const getonetoshow=async(req,res)=>{
   try{ const id=req.params.id
    if(!id){
      return  res.status(401).json({message:"id invalid or not found"})
    }
    const findone=await list.findById(id)
    if(!findone){
        res.status(401).json({
            message:"user not found"
        })
    }
    res.json({findone})}catch(err){
        res.json({
            message:err.message
        })
    }
}
module.exports={
    addlist,
    getlist,
    UpdateList,
    DeleteList,
     getonetoshow
}