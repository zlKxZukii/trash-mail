import dotenv from "dotenv";
dotenv.config({ quiet: true });

import { uploadsDir } from "./helper/account.js";
import redisClient from "./clients/redis.js";
import mailServer from "./smtpServer.js";

import express from "express";
import cors from "cors";
import apiRouter from "./routes/Router.js";
import Cleaner from "./clients/cleaner.js";
import { requireAuth } from "./helper/auth.js";
import cookieParser from "cookie-parser";

const app = express();
const PORT = process.env.PORT;

if (!process.env.CLIENT_URL) throw new Error("Keine Client Url!");
const clientUrl: string = process.env.CLIENT_URL;

app.use(cors({ origin: clientUrl }));
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use("/api", apiRouter);
app.use(
  "/data",
  requireAuth,
  express.static(uploadsDir, { index: false, dotfiles: "deny" }),
);

Cleaner.start(60);

app.listen(PORT, () => {
  console.log(`Express Server läuft auf http://localhost:${PORT}`);
});
