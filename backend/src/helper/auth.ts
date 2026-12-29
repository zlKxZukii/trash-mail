import type { NextFunction, Request, Response } from "express";

export function requireAuth(req:Request, res:Response, next:NextFunction) {
  // Beispiel mit Session / Cookie-Auth oder Bearer-Token:
  const authHeader = req.header("authorization");
  const accountKey = req.signedCookies.access_validator;
//   const isLoggedIn = Boolean(req.session?.userId || authHeader?.startsWith("Bearer "));
    console.log(authHeader)
    console.log(accountKey)
//   if (!isLoggedIn) {
//     return res.status(401).json({ error: "Unauthorized" });
//   }

  next();
}