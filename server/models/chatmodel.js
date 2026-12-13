const mongoose=require('mongoose');

const chatschema=new mongoose.Schema({
    members:[{type:mongoose.Schema.Types.ObjectId,ref:'users'}],
    lastmessage:{type:mongoose.Schema.Types.ObjectId,ref:'messages'},
    unreadmessage:{
        type:Number,
        default:0
    }
},{timestamps:true})

module.exports=mongoose.model('chat',chatschema)