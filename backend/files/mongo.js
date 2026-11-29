import { MongoClient } from 'mongodb';
import { configDotenv } from 'dotenv';
configDotenv();
const client = new MongoClient(process.env.mongo_url);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

const v=await connectToMongoDB();

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}