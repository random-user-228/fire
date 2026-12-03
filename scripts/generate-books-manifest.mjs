
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const booksDir = path.join(process.cwd(), "public", "books");
const manifestPath = path.join(booksDir, "manifest.json");

const files = fs.readdirSync(booksDir)
  .filter(file => file.toLowerCase().endsWith(".pdf"));

const documents = files.map(file => {
  const fullPath = path.join(booksDir, file);
  const buffer = fs.readFileSync(fullPath);

  const sha256 = crypto
    .createHash("sha256")
    .update(buffer)
    .digest("hex");

  const stats = fs.statSync(fullPath);

  return {
    id: file.replace(/\.pdf$/i, ""),
    title: file.replace(/\.pdf$/i, "").replace(/[-_]/g, " "),
    file: `/books/${encodeURIComponent(file)}`,
    size: stats.size,
    sha256,
    updatedAt: stats.mtime.toISOString()
  };
});

fs.writeFileSync(
  manifestPath,
  JSON.stringify({
    version: 1,
    documents
  }, null, 2)
);

console.log(`Згенеровано маніфест: ${documents.length} PDF`);
