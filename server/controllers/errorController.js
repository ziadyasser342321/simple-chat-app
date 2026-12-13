module.exports=(error,req,res,next)=>{
  res.status(error.statusCode || 500).json({
      message:error.message,
      stackTrace:error.stack,
      error
  })
}