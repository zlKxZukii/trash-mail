import { Router } from "express";
import type { Request, Response } from "express";

import { mailStore } from "./services/store.service.js";

interface CreateMailRequest {
    prefix?: string;
    ttlMinutes?: number;
}

const router = Router()

router.get("/inbox/:address/emails", (req: Request<{ inbox: string }>, res: Response) => {
    const { inbox } = req.params;
    // if (!user) {
    //     res.json({
    //         user: null,
    //         message: "Kein User da."
    //     });
    // };
});


router.post("/test", (req: Request<{}, {}, CreateMailRequest>, res: Response) => {
    console.log(req.body)
    res.json({ message: "OK" })
});

export default router;