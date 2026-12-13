const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

let database;

async function connectToDatabase() {
  if (!database) {
    await client.connect();
    database = client.db("secondchance");
    console.log("Connected to MongoDB");
  }

  return database;
}

module.exports = {
  connectToDatabase,
  client
};
