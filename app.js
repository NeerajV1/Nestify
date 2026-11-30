const express= require('express');
require('dotenv').config();
const app=express();
const controller=require('./controllers/home')
app.set('view engine','ejs')
const path=require('path');
app.use(express.urlencoded({ extended: true }));
const userRouter=require('./routes/user');
const hostRouter=require('./routes/host').host;
const homes=require('./routes/host').home;
const storeRouter=require('./routes/store')
const {mongoConnect,getDB}=require('./utils/databaseUtils');
app.use(express.static(path.join(__dirname,"/public")))
app.use(userRouter);
app.use(hostRouter);
app.use(storeRouter);
app.get("/",controller.getGlobalHomepage)
app.get('/seeHomeDetails',controller.sendDetailedHomeDescription)
// app.get('/getPage',controller.getpage)
mongoConnect((client)=>{
    console.log(client);
    app.listen(3000,()=>{
    console.log("server running on http://localhost:3000")
})
})
