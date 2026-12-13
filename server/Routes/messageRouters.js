const router=require('express').Router();
const messageRouter=require('../controllers/messageController')
const authRouter=require('../controllers/authController')

router.post('/new-message',authRouter.protected,messageRouter.newmessage);
router.get('/all-message/:chatId',authRouter.protected,messageRouter.getallmessage);


module.exports=router