const mongoose=require('mongoose');
const validator=require('validator');
const bcrypt=require('bcrypt');

const userschema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        validate:[validator.isEmail,'invalid email, please enter another one!']
    },
    password:{
        type:String,
        required:true,
        select:false
    },
    profilepic:String
},
 { 
    timestamps:true
 }
);

userschema.pre('save',async function(){
  if(this.isModified('password')){
    this.password=await bcrypt.hash(this.password,10)
  }
})

userschema.methods.comparePassword=async function(pswd,pswdDB){
 return await bcrypt.compare(pswd,pswdDB)
}

module.exports=mongoose.model('user',userschema);