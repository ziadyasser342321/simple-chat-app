const Message=require('./../models/messagemodel');
const Chat=require('./../models/chatmodel')
const CustomeError=require('./../utills/appError');
const asyncErrorHandler=require('./../utills/asyncErrorHandler');

const newmessage=asyncErrorHandler(async (req,res,next)=>{
  const {chatId,text}=req.body;
  const newmessage=await Message.create({chatId,sender:req.user.id,text})

  const updatelastmessage=await Chat.findByIdAndUpdate(req.body.chatId,{lastmessage:newmessage.id,$inc:{unreadmessage:1}})

  res.status(201).json({
    status:"success",
    data:{
        newmessage
    }

  })
});

const getallmessage=asyncErrorHandler(async (req,res,next)=>{
 const message=await Message.find({chatId:req.params.chatId}).sort({createdAt:1})

  res.status(200).json({
    status:"success",
    data:{
        message
    }

  })
});

module.exports={newmessage,getallmessage};