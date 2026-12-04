import crypto from "crypto";

export const generateStoragePath = (
  ownerId: string,
  category: string,
  originalName: string
): { path: string; ext: string } => {
  const ext = originalName.split(".").pop()?.toLowerCase() ?? "bin";
  const safeCategory = category.replace(/[^a-z0-9_-]/gi, "_");
  const uuid = crypto.randomUUID();
  return { path: `${ownerId}/${safeCategory}/${uuid}.${ext}`, ext };
};