import { MongoClient, Db } from "mongodb";
let client: MongoClient | undefined;
let clientPromise: Promise<MongoClient> | undefined;
declare global { var _mongoClientPromise: Promise<MongoClient> | undefined; }
export async function getDb(): Promise<Db> {
  const uri=process.env.MONGODB_URI;
  if(!uri) throw new Error("MONGODB_URI is not configured");
  if(process.env.NODE_ENV==="development") {
    if(!global._mongoClientPromise) global._mongoClientPromise=new MongoClient(uri).connect();
    clientPromise=global._mongoClientPromise;
  } else {
    if(!clientPromise) { client=new MongoClient(uri); clientPromise=client.connect(); }
  }
  return (await clientPromise!).db();
}
