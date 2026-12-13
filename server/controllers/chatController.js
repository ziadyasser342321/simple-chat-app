const Chat=require('./../models/chatmodel')
const CustomeError=require('./../utills/appError');
const asyncErrorHandler=require('./../utills/asyncErrorHandler');

const newChat=asyncErrorHandler(async (req,res,next)=>{
  const newchat=await Chat.create(req.body);

  res.status(200).json({
    status:"success",
    message:"new chat created",
    data:{
        newchat
    }
  })

});

const getallchat=asyncErrorHandler(async(req,res,next)=>{
    const chats=await Chat.find({members:{$in:req.user.id}})

    res.status(200).json({
        status:"success",
        message:"your chats",
        length:chats.length,
        data:{
            chats
        }
    })
});

module.exports={newChat,getallchat};