import { Router } from "express";
import type { Request, Response } from "express";
import client from "../clients/redis.js";
import { timeLog } from "node:console";
import accountRouter from "./accountRoute.js"
import inboxRouter from "./inboxRoute.js"


const router = Router();

router.use(accountRouter)
router.use(inboxRouter)

export default router;