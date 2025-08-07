import { config } from 'dotenv';
import { MongoClient, Db } from 'mongodb';

config({ path: '../.env' });

const client = new MongoClient(process.env.DB_CONNECTION);

/**
 * @type {Db | null}
 */
let db = null;

/**
 * @returns {Promise<Db>}
 */

// connects to MongoDB database and returns instance
export async function connect() {
    if (!db) {
        await client.connect();
        db = client.db("complaints");
        console.log("Connected to MongoDB");
    }
    return db;
}