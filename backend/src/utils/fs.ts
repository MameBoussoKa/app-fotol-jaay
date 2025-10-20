import fs from "fs";
import path from "path";

export function ensureUploadsDir() {
  const dir = path.resolve(process.cwd(), "uploads");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created uploads directory at ${dir}`);
  }
  return dir;
}

export default { ensureUploadsDir };
