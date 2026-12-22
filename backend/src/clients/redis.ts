import { createClient, type RedisClientType } from "redis";

import dotenv from "dotenv";
dotenv.config({quiet:true
});

const URL: string = process.env.REDIS_URL ?? "redis://localhost";
const PORT: number = Number(process.env.REDIS_PORT) ?? 6379;

const client: RedisClientType = createClient({ url: URL + ":" + PORT });

client.on("error", (err) => console.error("Redis Error", err));
client.on("ready", () => console.log("Redis Client verbunden auf Port:", process.env.REDIS_PORT));

try {
  await client.connect();
} catch (err) {
  console.error("❌ Redis konnte nicht verbunden werden:", err);
}

export default client;