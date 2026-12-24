import type { Request, Response, NextFunction } from "express";

const EMAIL_MAX_LENGTH: number = 254;
const BASIC_EMAIL_REGEX: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmailFormat(email: string): boolean {
  if (email.length > EMAIL_MAX_LENGTH) return false;
  return BASIC_EMAIL_REGEX.test(email);
}

export function inputValidator(req: Request, res:Response, next:NextFunction) {
  const { name, email } = req.body ?? {};
  if (!name || !email) {
    return res.status(400).json({ error: "NAME and EMAIL are required" });
  }

  if (typeof name !== "string" || name.trim().length === 0) {
    return res.status(400).json({ error: "INVALID NAME" });
  }

  if (typeof email !== "string" || email.trim().length === 0) {
    return res.status(400).json({ error: "INVALID EMAIL" });
  }

  const normalizedEmail = email.trim().toLocaleLowerCase();
  if (!isValidEmailFormat(email)) {
    return res.status(400).json({ error: "INVALID_EMAIL_FORMAT" });
  }

  req.body.email = normalizedEmail;
  req.body.name = name.trim();

  return next();
}
