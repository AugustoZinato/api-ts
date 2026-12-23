import { getAllUsers, createUser, getUser } from "../controllers/userController";
import { Router } from "express";

const router = Router();

router.get("/", getAllUsers);
router.get("/:id", getUser);
router.post("/", createUser);

export default router;
