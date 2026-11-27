import { MongoClient } from "mongodb";
import type { Db } from "mongodb";

const globalForMongo = globalThis as unknown as { mongoClientPromise?: Promise<MongoClient> };

// One shared connection for the whole app. In development the hot reload
// would otherwise open a new connection on every save.
export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is missing. Add it to .env.local (see .env.example) and restart the server.");
  }

  if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise = new MongoClient(uri, { ignoreUndefined: true }).connect();
  }

  try {
    const client = await globalForMongo.mongoClientPromise;
    return client.db(process.env.MONGODB_DB ?? "open-certify");
  } catch (error) {
    // Forget the failed attempt so the next request can try again
    globalForMongo.mongoClientPromise = undefined;
    throw error;
  }
}
