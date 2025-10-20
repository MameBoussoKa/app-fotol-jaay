import path from "path";
import fs from "fs";

export function toPublicUrl(filename: string) {
  return `/uploads/${filename}`;
}

export function deleteFile(filename: string) {
  try {
    const p = path.resolve(process.cwd(), "uploads", filename);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  } catch (err) {
    // ignore
  }
}
