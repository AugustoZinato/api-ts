import type { Request, Response } from "express";
import { Router } from "express";

const router = Router();

router.route("/").get((req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

export default router;
