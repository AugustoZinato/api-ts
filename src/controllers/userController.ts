import type { Request, Response } from "express";
import { listUsers, getUserById, registerUser } from "../services/userService";

export function getAllUsers(req: Request, res: Response) {
  return res.status(200).json(listUsers());
}

export function getUser(req: Request, res: Response) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ error: "INVALID ID" });
  }

  try {
    const user = getUserById(id);
    return res.status(200).json(user);
  } catch (error) {
    if (error instanceof Error && error.message === "USER_NOT_FOUND") {
      res.status(400).json({ error: "USER NOT FOUND" });
    }
    return res.status(500).json({ error: "SERVER INTERNAL ERROR" });
  }
}

export function createUser(req: Request, res: Response) {
  const { name, email } = req.body ?? {};

  if (!name || !email) {
    return res.status(400).json({ error: "NAME and EMAIL are required" });
  }

  try {
    const created = registerUser({ name, email });
    return res.status(201).json(created);
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_ALREADY_EXISTS") {
      res.status(409).json({error:"EMAIL ALREADY EXISTS"})
    }
    return res.status(500).json({ error: "SERVER INTERNAL ERROR" });
  }
}
