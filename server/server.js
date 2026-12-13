require('dotenv').config({path:'./config.env'})
const connect_db=require('./config/dbconfig')
const app=require('./app')


connect_db();

const port=process.env.PORT || 3007
app.listen(port,()=>{
    console.log('server is working on port:',port)
})