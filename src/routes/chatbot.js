const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const prompttemplate= require("../../variables")
// Gemini setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

// IMPORTANT: import your DB model directly (NOT axios)
const List = require("../models/lists");
const authorization = require("../middleware/authorization");
router.post("/chat",authorization, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }
    // prompt forcing JSON output
const prompt = prompttemplate.replace("${message}",String(message))

    const result = await model.generateContent(prompt);

    const text = result?.response?.text?.();

    if (!text) {
      return res.status(500).json({ error: "No response from Gemini" });
    }

    // clean response
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let data;

    try {
      data = JSON.parse(cleaned);
    } catch (err) {
      console.log("INVALID JSON FROM GEMINI:", text);

      return res.json({
        success: false,
        error: "AI returned invalid JSON",
      });
    }

    // ACTION: add task
    if (data.action === "addTask") {
      if (!data.title) {
  return res.status(400).json({ error: "Title is required" });
}
      await List.create({
        title: data.title,
        body: data.body || "",
        user:req.user._id
      });

      return res.json({
        success: true,
        message: "Task added successfully",
      });
    }

    else if(data.action=== "getTasks"){
      try{    const AllListOfUser = await List.find({user:req.user._id})
     if(AllListOfUser.length <=0){
        return res.status(404).json({
            message:"no task found"
        })
     } 
     return res.json({
       message:"all list found succesfully",
       AllListOfUser
     })}catch(err){
       return res.status(500).json({
            error:err.message
        })
     }
    }
else {
  return res.json({
    success: false,
    message: "No valid action detected",
  });
}
  } catch (err) {
    console.log("CHAT ERROR:", err);

    return res.status(500).json({
      error: err.message,
    });
  }
});

// router.get("/chat/get",authorization,async(req,res)=>{
// try{  const message = req.body
//   if(!message){
//    return res.status(400).json({message:"input invalid"})
//   }
// const prompt = prompttemplate.replace("${message}",String(message))
//  const result = await model.generateContent(prompt);
//   if(!result){
//    return res.status(500).json({message:"no response from gemini"})
//   }
//   const text = result?.response?.text?.()
//   if(!text){
//     return res.status(500).json({message:"text not recieved"})
//   }
//  const cleaned = text
//       .replace(/```json/g, "")
//       .replace(/```/g, "")
//       .trim();

//     let data;
//     data = JSON.parse(cleaned)
//     if(!data){
//      return res.status(500).json({message:"no data available"})
//     }
//     if(!data.action==="getTasks"){
//       return res.json({ message: "no valid action" });  
//     }
//     if(data.action=== "getTasks"){
//       try{    const AllListOfUser = await List.find({user:req.user._id})
//      if(AllListOfUser.length <=0){
//         return res.status(404).json({
//             message:"no task found"
//         })
//      } 
//      return res.json({
//        message:"all list found succesfully",
//        AllListOfUser
//      })}catch(err){
//         res.status(500).json({
//             error:err.message
//         })
//      }
//     }
// }
// catch(err){
//  return res.status(500).json({error:err.message})
// }
// })

module.exports = router;