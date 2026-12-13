const router=require('express').Router();
const userController=require('./../controllers/userController')
const authController=require('./../controllers/authController')

router.get('/get-logged-user',authController.protected,userController.getlogeduser);
router.get('/get-all-user',authController.protected,userController.getallusers);



module.exports=router;