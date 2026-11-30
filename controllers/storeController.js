const Fav = require('../models/favouritesManagement');

// GET /bookings
exports.getbookings = (req, res, next) => {
    res.render('store/bookings', {
        pageTitle: 'My Bookings',
        currentPage: 'bookings'
    });
};

// GET /favourites
exports.getFavouriteList = async (req, res, next) => {
    try {
        const favouriteHomes = await Fav.getAllDetails();
        res.render('store/favourites', {
            homes: favouriteHomes,
            pageTitle: 'My Favourites',
            currentPage: 'favourites'
        });
    } catch (err) {
        console.error("Error fetching favourites:", err);
        res.status(500).send("Server Error");
    }
};

// POST /favourites
exports.postAddToFav = async (req, res, next) => {
    const homeId = req.body.id || req.body.homeId;
    try {
        const fav = new Fav(homeId);
        await fav.save();
        res.redirect('/favourites');
    } catch (err) {
        console.error("Error adding to favourites:", err);
        res.status(500).send("Server Error");
    }
};

// POST /deleteFav/:homeid
exports.deleteFav = async (req, res, next) => {
    const homeId = req.params.homeid;
    try {
        await Fav.deleteById(homeId);
        res.redirect('/favourites');
    } catch (err) {
        console.error("Error deleting from favourites:", err);
        res.status(500).send("Server Error");
    }
};