import { MongoClient } from 'mongodb';
import 'dotenv/config'

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error('MONGODB_URI is not set. Add it to api/.env.');
}

export const client = new MongoClient(uri);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

export const db = client.db('railwayDB');

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}
