const mongoose = require("mongoose")

const listschema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    body:{
        type:String,
    },
    user: {
            type:mongoose.Schema.Types.ObjectId,
            ref:"user",
            required:true
        }
    

},
{
    timestamps:true
}
)
const list= mongoose.model("list",listschema)
module.exports=list 