const homecls = require('../models/homeHandling');
const favcls = require('../models/favouritesManagement');
const path = require('path');

exports.getUserpage = (req, res, next) => {
    console.log("on user page", req.url, req.method);
    res.sendFile(path.join(__dirname, '../views/store/user.html'));
};

exports.getaddHome = (req, res, next) => {
    res.sendFile(path.join(__dirname, '../views/host/addHome.html'));
};

exports.postaddHome = async (req, res, next) => {
    console.log("Form Data Received:", req.body);
    try {
        const { houseName, price, rating, location, HousePhoto } = req.body;
        const obj = new homecls(houseName, price, rating, location, HousePhoto);
        await obj.save();
        console.log("home saved");
        res.render('host/addedHomeConfirmation', { house: houseName });
    } catch (err) {
        console.error("Error saving home:", err);
        res.status(500).send("Failed to save home");
    }
};

exports.gethostpage = (req, res, next) => {
    res.sendFile(path.join(__dirname, '../views/host/host.html'));
};

exports.getGlobalHomepage = async (req, res, next) => {
    console.log("home page", req.url, req.method);
    try {
        const homes = await homecls.fetchAll();
        console.log("homes registered:", homes);
        res.render('store/globalHomePage', { homes });
    } catch (err) {
        console.log("Error fetching homes from MongoDB:", err);
        res.status(500).send("Database Error");
    }
};

exports.sendDetailedHomeDescription = async (req, res, next) => {
    const homeId = req.query.id || req.params.id;
    try {
        const selectedHome = await homecls.findById(homeId);
        if (!selectedHome) {
            return res.redirect("/");
        }
        res.render('store/home-detail', {
            home: selectedHome
        });
    } catch (err) {
        console.error("Error fetching home details:", err);
        res.redirect("/");
    }
};

exports.gethosthomelist = async (req, res, next) => {
    try {
        const homes = await homecls.fetchAll();
        console.log("homes registered:", homes);
        res.render('host/host-home-list.ejs', { homes });
    } catch (err) {
        console.error("Error fetching host home list:", err);
        res.status(500).send("Database Error");
    }
};

exports.editHome = async (req, res, next) => {
    const homeid = req.query.id || req.params.id;
    try {
        const home = await homecls.findById(homeid);
        if (!home) {
            console.log("no such home exists!");
            return res.status(404).sendFile(path.join(__dirname, "../views/404.html"));
        }
        res.render('host/edit-home.ejs', { home });
    } catch (err) {
        console.error("Error loading edit home page:", err);
        res.status(500).send("Database Error");
    }
};

exports.postEditHome = async (req, res, next) => {
    const id = req.query.id || req.body.id;
    try {
        const existingHome = await homecls.findById(id);
        if (!existingHome) {
            return res.status(404).sendFile(path.join(__dirname, "../views/404.html"));
        }

        const updatedData = {
            houseName: String(req.body.houseName),
            price: String(req.body.price),
            rating: String(req.body.rating),
            location: String(req.body.location),
            HousePhoto: String(req.body.HousePhoto)
        };

        await homecls.updateById(id, updatedData);
        res.redirect("/hosthomelist");
    } catch (err) {
        console.error("Failed to update home:", err);
        res.status(500).send("Failed to update home");
    }
};

exports.deleteHomeListing = async (req, res, next) => {
    const id = req.params.id;
    try {
        await homecls.deleteById(id);
        await favcls.deleteById(id);
        res.redirect("/hosthomelist");
    } catch (err) {
        console.error("Failed to delete home:", err);
        res.status(500).send("Delete operation failed");
    }
};