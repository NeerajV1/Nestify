const storeController=require('../controllers/storeController')
const express=require('express')
const store=express.Router();
store.get('/bookings',storeController.getbookings)
store.get('/favourites',storeController.getFavouriteList)
store.post('/favourites',storeController.postAddToFav)
store.post('/deleteFav/:homeid',storeController.deleteFav)
module.exports=store;