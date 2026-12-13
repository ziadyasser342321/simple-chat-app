const User=require('./../models/usermodel');
const CustomeError=require('./../utills/appError');
const asyncErrorHandler=require('./../utills/asyncErrorHandler');
const jwt=require('jsonwebtoken');

const signToken=(id)=>{
   return jwt.sign({id},process.env.SECRET_STR,{expiresIn:process.env.LOGIN_EXPIRES})
}

const signup=asyncErrorHandler(async (req,res,next)=>{
   const user=await User.create(req.body);

   const token=signToken(user.id)

   user.password=undefined;
   res.status(201).json({
    status:'successful',
    token,
    data:{
        user
    }
   })
})

const login=asyncErrorHandler(async (req,res,next)=>{
  const user=await User.findOne({email:req.body.email}).select('+password');

  if(!user || !(await user.comparePassword(req.body.password,user.password))){
    return next(new CustomeError('you enter a wrong password or email!',401))
  }

  const token=signToken(user.id)
  res.status(200).json({
    status:'success',
    token
  })
})

const protected=asyncErrorHandler((req,res,next)=>{
  const token=req.headers.authorization.split(' ')[1];
  if(!token){
    return next(new CustomeError('you are not logged in!',401))
  }

  const decodedtoken=jwt.verify(token,process.env.SECRET_STR)
  req.user={id:decodedtoken.id}

  next()
})

module.exports={signup,login,protected,signToken};