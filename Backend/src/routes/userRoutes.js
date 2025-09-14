const {signUp,login,getUser, getAllUser, deleteUser}=require('../controller/userController')
const express = require('express')
const router = express.Router()
const authMiddleware=require('../middleware/authMiddleware')
router.post('/signUp',signUp)
router.post('/login',login)
router.get('/getUser',authMiddleware,getUser)
router.get('/getAllUser',getAllUser)
router.delete('/deleteUser/:id',authMiddleware,deleteUser);
module.exports=router