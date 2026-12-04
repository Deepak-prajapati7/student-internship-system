import { Request, Response, NextFunction } from "express";
import { env } from "../config/env";

const ALLOWED_MIMES = ["application/pdf", "image/png", "image/jpeg"];
const MAGIC_BYTES: Record<string, (buf: Buffer) => boolean> = {
  "application/pdf": (b) => b.length >= 4 && b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46,
  "image/png": (b) =>
    b.length >= 8 &&
    b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 &&
    b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a,
  "image/jpeg": (b) => b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
};

export const validateFile = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (!req.file) {
    next();
    return;
  }

  const { buffer, mimetype, originalname, size } = req.file as Express.Multer.File & { buffer: Buffer };
  const maxSize = parseInt(env.MAX_FILE_SIZE, 10);

  if (!buffer || buffer.length === 0) {
    res.status(400).json({ success: false, message: "Uploaded file is empty" });
    return;
  }

  if (size > maxSize) {
    res.status(400).json({ success: false, message: "File exceeds 10 MB limit" });
    return;
  }

  if (!ALLOWED_MIMES.includes(mimetype)) {
    res.status(400).json({ success: false, message: "Unsupported file type" });
    return;
  }

  const ext = originalname.split(".").pop()?.toLowerCase() ?? "";
  const allowedExts: Record<string, string[]> = {
    "application/pdf": ["pdf"],
    "image/png": ["png"],
    "image/jpeg": ["jpg", "jpeg"],
  };
  if (!allowedExts[mimetype]?.includes(ext)) {
    res.status(400).json({ success: false, message: "File extension mismatch" });
    return;
  }

  const magicCheck = MAGIC_BYTES[mimetype];
  if (magicCheck && !magicCheck(buffer)) {
    res.status(400).json({ success: false, message: "File signature verification failed" });
    return;
  }

  next();
};