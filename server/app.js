const express=require('express');
const globalerrorhandler=require('./controllers/errorController');
const authrouter=require('./Routes/authRouters')
const userrouter=require('./Routes/userRouters')
const chatrouter=require('./Routes/chatRouters')
const messagerouter=require('./Routes/messageRouters')

const app=express();
app.use(express.json({limit:'20kb'}));

app.use('/api/v1/user',userrouter);
app.use('/api/v1/auth',authrouter);
app.use('/api/v1/chat',chatrouter);
app.use('/api/v1/message',messagerouter);


app.use(globalerrorhandler)
module.exports=app