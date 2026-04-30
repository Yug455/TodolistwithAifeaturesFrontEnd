const mongoose = require("mongoose")
const userSchema =  new mongoose.Schema({
    name:{
        type : String,
        required: true,
        lowercase:true
    },
    emailID:{
        type : String,
        required:true,
        trim:true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },
    password:{
        required:true,
        type:String,
        // select:false
    },
},
{timestamps:true}
)
const user = mongoose.model("user",userSchema)
module.exports=user