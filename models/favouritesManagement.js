const { getDB } = require('../utils/databaseUtils');
const { ObjectId } = require('mongodb');

module.exports = class Fav {
    constructor(homeId) {
        // Store homeId as a string or ObjectId consistently
        this.homeId = String(homeId);
    }

    // 1. Add to favourites (prevents duplicate entries)
    async save() {
        const db = getDB();
        const existingFav = await db.collection('favourites').findOne({ homeId: this.homeId });
        
        if (existingFav) {
            return existingFav; // Already favourited, skip inserting duplicate
        }

        return db.collection('favourites').insertOne({ homeId: this.homeId });
    }

    // 2. Fetch raw favourite records
    static fetchAll() {
        const db = getDB();
        return db.collection('favourites').find().toArray();
    }

    // 3. Fetch full home details for all favourited homes
    static async getAllDetails() {
        const db = getDB();
        
        // Step 1: Get all favourited home IDs
        const favRecords = await db.collection('favourites').find().toArray();
        
        // Step 2: Convert valid string IDs into MongoDB ObjectIds
        const objectIds = favRecords
            .map(fav => fav.homeId)
            .filter(id => ObjectId.isValid(id))
            .map(id => new ObjectId(id));

        if (objectIds.length === 0) {
            return [];
        }

        // Step 3: Query the 'homes' collection for all matching _ids
        return db.collection('homes').find({ _id: { $in: objectIds } }).toArray();
    }

    // 4. Delete a home from favourites by its homeId
    static deleteById(homeId) {
        const db = getDB();
        return db.collection('favourites').deleteOne({ homeId: String(homeId) });
    }
};