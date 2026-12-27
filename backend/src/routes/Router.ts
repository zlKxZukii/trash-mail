import { Router } from "express";
import type { Request, Response } from "express";
import client from "../clients/redis.js";
import { timeLog } from "node:console";

import accountRouter from "./accountRoute.js"


const router = Router();

router.use(accountRouter)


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

export default router;