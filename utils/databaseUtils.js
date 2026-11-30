const mongo=require('mongodb');
const mongoClient=mongo.MongoClient;
const mongo_uri=process.env.MONGO_URI;
let _db;
const mongoConnect=(callback)=>{
  mongoClient.connect(mongo_uri).then((client)=>{
  console.log(client);
  _db=client.db("airbnb");
  callback(client);
}).catch(err=>{
  console.log("error while connecting to mongodb:",err);
});
}
const getDB=()=>{
  if(!_db){
    throw new Error("did not connect to database");
  }
  return _db;
}
module.exports={mongoConnect,getDB};
