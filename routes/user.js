const express=require('express');
const user=express.Router();
const controller=require('../controllers/home')
user.get("/user",controller.getUserpage);
module.exports=user;