const User=require('./../models/usermodel');
const CustomeError=require('./../utills/appError');
const asyncErrorHandler=require('./../utills/asyncErrorHandler');

const getlogeduser=asyncErrorHandler(async (req,res,next)=>{
   const user=await User.findById(req.user.id);
   
   res.status(200).json({
    status:"success",
    message:"user fetched successfully",
    data:{
        user
    }
   })
})
const getallusers=asyncErrorHandler(async (req,res,next)=>{
   const user=await User.find({_id:{$ne:req.user.id}});
   
   res.status(200).json({
    status:"success",
    length:user.length,
    message:"users fetched successfully",
    data:{
        user
    }
   })
})

module.exports={getlogeduser,getallusers};