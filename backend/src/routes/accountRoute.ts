import { Router } from "express";
import type { Request, Response } from "express";
import client from "../clients/redis.js";
import Cleaner from "../clients/cleaner.js";

interface CreateMailRequest {
  address?: string;
  ttlMinutes?: number;
}

const router = Router();

router.post(
  "/createtrash",
  async (req: Request<{}, {}, CreateMailRequest>, res: Response) => {
    const { ttlMinutes, address } = req.body;
    if (typeof ttlMinutes !== "number" || Number.isNaN(ttlMinutes)) {
      return res
        .status(400)
        .json({ error: "ttlMinutes muss eine Zahl sein.", state: "time" });
    }

    if (ttlMinutes < 10 || ttlMinutes > 60) {
      return res.status(400).json({
        error: "ttlMinutes muss zwischen 10 und 60 liegen.",
        state: "time",
      });
    }

    if (address === "" || address?.includes(" ")) {
      return res
        .status(400)
        .json({ error: "Keinen gültigen Namen angegeben.", state: "name" });
    }
    const prefix = `user:${address}:mail`;
    const result = await client.set(prefix, `${address}`, {
      NX: true,
      EX: ttlMinutes * 60,
    });

    if (!result) {
      return res
        .status(400)
        .json({ error: "Name bereits vergeben!", state: "name" });
    }
    res.json({ address, ttlMinutes });
  },
);

type AddressParams = {
  address: string;
};

router.post(
  "/:address",
  async (req: Request<AddressParams, {}, CreateMailRequest>, res: Response) => {
    const address = req.params.address.trim().toLowerCase();

    const user = await client.get(`user:${address}:mail`);
    const time = await client.ttl(`user:${address}:mail`);
    if (!user || user === null) {
      Cleaner.clean(address);
      return res
        .status(400)
        .json({ error: "Session abgelaufen", state: "name" });
    }
    res.json({ time });
  },
);

export default router;
