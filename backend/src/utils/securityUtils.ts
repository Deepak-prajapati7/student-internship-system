import crypto from "crypto";

export const generateToken = (): string => crypto.randomBytes(32).toString("hex");

export const sanitizeObjectId = (id: string): string => id.replace(/[^a-zA-Z0-9]/g, "");

export const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);