// Shows how much space each collection uses and which documents are the biggest.
//
//   npm run db:stats

import { MongoClient } from "mongodb";

if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI is missing. Add it to .env.local first.");
  process.exit(1);
}

const client = new MongoClient(process.env.MONGODB_URI);

function mb(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

try {
  await client.connect();
  const db = client.db(process.env.MONGODB_DB ?? "open-certify");
  const collections = await db.listCollections().toArray();

  if (collections.length === 0) {
    console.log("The database is empty.");
  }

  for (const { name } of collections) {
    const collection = db.collection(name);
    const count = await collection.estimatedDocumentCount();
    let line = `${name.padEnd(22)} ${String(count).padStart(7)} documents`;

    try {
      const stats = await db.command({ collStats: name });
      line += `   data ${mb(stats.size)}   storage ${mb(stats.storageSize)}   indexes ${mb(stats.totalIndexSize)}`;
    } catch {
      line += "   (size not available on this cluster)";
    }
    console.log(line);

    // The three biggest documents tell you what is taking the space
    try {
      const biggest = await collection
        .aggregate([{ $project: { size: { $bsonSize: "$$ROOT" } } }, { $sort: { size: -1 } }, { $limit: 3 }])
        .toArray();
      for (const doc of biggest) console.log(`    biggest: ${doc._id}  ${(doc.size / 1024).toFixed(1)} KB`);
    } catch {
      // $bsonSize needs MongoDB 4.4 or newer
    }
  }
} finally {
  await client.close();
}
