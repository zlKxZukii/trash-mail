import path from "node:path";
import fs from "node:fs/promises";
import client from "./redis.js";
import { rm } from "node:fs/promises";
import type { Response } from "express";
import { resolve4 } from "node:dns/promises";

class Cleaner {
  private timer: NodeJS.Timeout | null = null;
  private UPLOAD_ROOT = path.resolve(import.meta.dirname, "../../uploads");
  
  start(intervall = 60) {
    if (this.timer) return;
    const timer = intervall * 60000;
    this.timer = setInterval(() => {
      this.scanner();
    }, timer);
  }

  stop() {
    if (!this.timer) return;
    clearInterval(this.timer);
    this.timer = null;
  }

  async scanner() {
    const entries = await fs.readdir(this.UPLOAD_ROOT, { withFileTypes: true });
    entries
      .filter((entry) => entry.isDirectory())
      .map(async (entry) => {
        const user = await client.exists(`user:${entry.name}:mail`);
                console.log(entry)
                console.log(user)
        if (!user) {
          await this.clean(entry.name);
        }
      });
  }

  async clean(name:string, res?:Response, cookie?:boolean) {
    if (cookie) {
      res?.clearCookie("access_validator")
    }
    await rm(`${this.UPLOAD_ROOT}/${name}`, {
      recursive: true,
      force: true,
    });
  }
}

export default new Cleaner();