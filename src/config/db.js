const mongoose = require("mongoose")
const connectDB=async ()=>{
    try{
        await mongoose.connect("mongodb+srv://yugmalhotr91_db_user:p5MpDUElfoyUF4bi@cluster0.oejvndi.mongodb.net/mongopractice")
        console.log("db connected")
    }
    catch(err){
        console.log(err.message)
    }
    
}
module.exports=connectDB
