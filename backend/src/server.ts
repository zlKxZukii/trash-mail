import dotenv from "dotenv";
dotenv.config({ quiet: true });

import redisClient from "./clients/redis.js";
import mailServer from "./smtpServer.js";

import express from "express";
import cors from "cors";
import apiRouter from "./routes/Router.js";
import client from "./clients/redis.js";
import Cleaner from "./clients/cleaner.js";

const app = express();
const PORT = process.env.PORT;

if (!process.env.CLIENT_URL) throw new Error("Keine Client Url!");
const clientUrl: string = process.env.CLIENT_URL;

app.use(cors({ origin: clientUrl }));
app.use(express.json());

app.use("/api", apiRouter);

const thing = await client.ttl("trashmail:phishing.fakeaccount");

Cleaner.start(60)

app.listen(PORT, () => {
  console.log(`Express Server läuft auf http://localhost:${PORT}`);
});
