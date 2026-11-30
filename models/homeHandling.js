const { getDB } = require('../utils/databaseUtils');
const { ObjectId } = require('mongodb');

module.exports = class home {
    constructor(housename, price, rating, location, housephoto) {
        this.houseName = housename;
        this.price = price;
        this.rating = rating;
        this.location = location;
        this.HousePhoto = housephoto;
    }

    save() {
        const db = getDB();
        return db.collection('homes').insertOne(this);
    }

    static fetchAll() {
        const db = getDB();
        return db.collection('homes').find().toArray();
    }

    static findById(homeId) {
        const db = getDB();
        if (!ObjectId.isValid(homeId)) return Promise.resolve(null);
        return db.collection('homes').findOne({ _id: new ObjectId(homeId) });
    }

    static updateById(homeId, updatedData) {
        const db = getDB();
        return db.collection('homes').updateOne(
            { _id: new ObjectId(homeId) },
            { $set: updatedData }
        );
    }

    static deleteById(homeId) {
        const db = getDB();
        return db.collection('homes').deleteOne({ _id: new ObjectId(homeId) });
    }
};