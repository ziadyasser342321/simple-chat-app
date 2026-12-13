const router=require('express').Router();
const chatRouter=require('./../controllers/chatController')
const authRouter=require('./../controllers/authController')

router.post('/create-new-chat',authRouter.protected,chatRouter.newChat);
router.get('/get-all-chat',authRouter.protected,chatRouter.getallchat);

module.exports=router