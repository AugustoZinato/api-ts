import { getAllUsers, createUser, getUser } from "../controllers/userController";
import { Router } from "express";
import { inputValidator } from "../validators/formDataValidator";

const router = Router();

router.get("/", getAllUsers);
router.get("/:id", getUser);
router.post("/",inputValidator, createUser);

export default router;
