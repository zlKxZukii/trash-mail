import { Router } from "express";
import type { Request, Response } from "express";

import { mailStore } from "./services/store.service.js";
import client from "./redis.js";
import { timeLog } from "node:console";

interface CreateMailRequest {
  address?: string;
  ttlMinutes?: number;
}

const router = Router();

router.get(
  "/inbox/:address/emails",
  (req: Request<{ inbox: string }>, res: Response) => {
    const { inbox } = req.params;
    // if (!user) {
    //     res.json({
    //         user: null,
    //         message: "Kein User da."
    //     });
    // };
  },
);

router.post(
  "/createtrash",
  async (req: Request<{}, {}, CreateMailRequest>, res: Response) => {
    const prefix = "trashmail:";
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

    const result = await client.set(`${prefix}${address}`, "mail", {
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
}

router.post(
  "/:address",
  async (req: Request<AddressParams, {}, CreateMailRequest>, res: Response) => {
    const address = req.params.address.trim().toLowerCase();

    const user = await client.get(`trashmail:${address}`);
    const time = await client.ttl(`trashmail:${address}`)
    if (!user || user === null) {
      return res
        .status(400)
        .json({ error: "Session abgelaufen", state: "name" });
    }
    res.json({ time });

  },
);

export default router;
