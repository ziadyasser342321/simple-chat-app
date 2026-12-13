const mongoose=require('mongoose');

const connect_db=async()=>{
    try{
        await mongoose.connect(process.env.CONN_STR)
        console.log('db connected successfully')
    }catch(error){
        console.log(error)

        process.exit(1)
    }
}

module.exports=connect_db

