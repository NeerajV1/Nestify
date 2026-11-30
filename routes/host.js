const express = require('express');
const host = express.Router();
const controller=require('../controllers/home')
// const path=require('path')
host.get("/host",controller.gethostpage);
let home=[];
// 1. GET route to render the form
host.get("/add-home", controller.getaddHome);

// 2. POST route to handle form submission
host.post("/add-home", controller.postaddHome);
host.get('/hosthomelist',controller.gethosthomelist);
host.get('/edit-home',controller.editHome);
host.post('/edit-home',controller.postEditHome);
host.post('/delete-home/:id',controller.deleteHomeListing);
module.exports = {host,home};