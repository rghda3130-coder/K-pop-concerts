import dotenv from "dotenv";
dotenv.config({ path: "./server/.env" });
import mongoose from "mongoose";
import Concert from "./models/Concert.js";
import concertsData from "../client/src/data/concerts.js";

await mongoose.connect(process.env.MONGODB_URI);

for (const item of concertsData) {
  await Concert.updateOne(
    { artist: item.artist },
    { image: `/images/${item.id}.jpg` }
  );
}

console.log(`Updated ${concertsData.length} concerts`);

await mongoose.disconnect();