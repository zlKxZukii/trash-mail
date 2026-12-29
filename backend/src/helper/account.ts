import dotenv from "dotenv";
dotenv.config({
  path: "./src/.env",
  quiet: true,
});

import crypto from "crypto";
import client from "../clients/redis.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Response } from "express";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const uploadsDir = path.resolve(__dirname, "..", "..", "uploads");

class Account {
  async createAccount(
    prefix: string,
    address: string,
    expire: number = 0,
    res: Response,
  ) {
    const webhookKey = this.createKey(64);
    const redisKey = this.createKey();
    const accountKey = this.createKey();
    await client.hSet(prefix, { webhookKey, redisKey, accountKey, address });
    await this.setExpire(prefix, expire);
    this.createDirection(address);
    this.createWebhook(webhookKey);
    this.createCookie(res, accountKey);
  }

  createKey(amount: number = 32) {
    const generatedKey = crypto.randomBytes(amount).toString("base64url");
    return generatedKey;
  }

  async setExpire(prefix: string, expire: number = 0) {
    const exLength = expire * 60;
    await client.expire(prefix, exLength);
  }

  createDirection(address: string) {
    const baseName = path.basename(address);
    const target = path.resolve(uploadsDir, baseName);
    fs.mkdirSync(target, { recursive: true });

    return { target, baseName };
  }

  createWebhook(webhookKey: string) {
    console.log("Webhook Key:", webhookKey);
  }

  async createCookie(res: Response, accountKey: string) {
    res.cookie("access_validator", accountKey, {
      domain: process.env.DOMAIN,
      signed: true,
      secure: true,
      httpOnly: true,
      sameSite: "lax",
    });
  }
}

export default new Account();
