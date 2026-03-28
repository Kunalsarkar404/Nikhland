import { MongoClient } from 'mongodb'

let client
let db

export async function connectToDatabase() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL)
    await client.connect()
    db = client.db(process.env.DB_NAME)
  }
  return { client, db }
}

export async function getDatabase() {
  const { db } = await connectToDatabase()
  return db
}