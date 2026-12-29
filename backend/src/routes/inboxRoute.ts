import { Router } from "express";
import type { Request, Response } from "express";

interface CreateMailRequest {
  address?: string;
  ttlMinutes?: number;
}

const router = Router()

router.get(
  "/test",
  async (req: Request<{}, {}, CreateMailRequest>, res: Response) => {
    res.json({ message: "OK" });
  },
);

router.get(
  "/inbox/:address",
  (req: Request<{ inbox: string }>, res: Response) => {
    const { inbox } = req.params;
    console.log(inbox)
    // if (!user) {
    //     res.json({
    //         user: null,
    //         message: "Kein User da."
    //     });
    // };
  },
);

export default router;