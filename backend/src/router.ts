import { Router, Request, Response } from "express";

interface CreateMailRequest {
    prefix?: string;
    ttlMinutes?: number;
}

const router = Router()

router.post("/test", (req: Request<{}, {}, CreateMailRequest>, res: Response) => {
    
    const { prefix, ttlMinutes = 60 } = req.body;

    if (!prefix || typeof prefix !== "string") {
        res.status(400).json({ error: "Gültiger prefix wird benötigt" });
        return;
    }

    res.status(201).json({
        address: `${prefix}@trash-mail.local`,
        expiresInMinutes: ttlMinutes,
    });
});

export default router;