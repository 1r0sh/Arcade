const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const os = require("os");

const BASE_DIR = __dirname;
const FILES_DIR = path.join(BASE_DIR, "uploads", "files");
const TEXTS_DIR = path.join(BASE_DIR, "uploads", "texts");

fs.mkdirSync(FILES_DIR, { recursive: true });
fs.mkdirSync(TEXTS_DIR, { recursive: true });

const app = express();
app.use(express.json({ limit: "50mb" }));
app.use(express.static(path.join(BASE_DIR, "public")));

function timestamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return (
    d.getFullYear().toString() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    "_" +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
}

function safeFilename(name) {
  return name.replace(/[^\w\u0600-\u06FF.\-() ]+/g, "_").trim() || "file";
}

// prevent path traversal - only allow filenames actually inside the target dir
function safePath(dir, filename) {
  const target = path.join(dir, filename);
  if (!target.startsWith(dir)) return null;
  return target;
}

function getLocalIp() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return "127.0.0.1";
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, FILES_DIR),
  filename: (req, file, cb) => {
    const name = safeFilename(Buffer.from(file.originalname, "latin1").toString("utf8"));
    cb(null, `${timestamp()}_${name}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 1024 * 1024 * 1024 } }); // 1GB

// ---------- Pages ----------
app.get("/text", (req, res) => res.sendFile(path.join(BASE_DIR, "public", "text.html")));
app.get("/files", (req, res) => res.sendFile(path.join(BASE_DIR, "public", "files.html")));

// ---------- Text API ----------

// save a new text entry
app.post("/api/texts", (req, res) => {
  const text = (req.body.text || "").trim();
  if (!text) return res.status(400).json({ ok: false, error: "Text is empty" });
  const filename = `${timestamp()}.txt`;
  fs.writeFileSync(path.join(TEXTS_DIR, filename), text, "utf8");
  res.json({ ok: true, filename });
});

// list saved texts (with short preview)
app.get("/api/texts", (req, res) => {
  const items = fs.readdirSync(TEXTS_DIR).map((fname) => {
    const p = path.join(TEXTS_DIR, fname);
    const stat = fs.statSync(p);
    const content = fs.readFileSync(p, "utf8");
    const preview = content.length > 140 ? content.slice(0, 140) + "…" : content;
    return { filename: fname, preview, time: stat.mtime, mtime: stat.mtimeMs };
  });
  items.sort((a, b) => b.mtime - a.mtime);
  res.json({ items });
});

// get full content of one text entry (used for the copy button)
app.get("/api/texts/:filename", (req, res) => {
  const p = safePath(TEXTS_DIR, req.params.filename);
  if (!p || !fs.existsSync(p)) return res.status(404).json({ ok: false, error: "Not found" });
  res.json({ ok: true, content: fs.readFileSync(p, "utf8") });
});

// delete a text entry
app.delete("/api/texts/:filename", (req, res) => {
  const p = safePath(TEXTS_DIR, req.params.filename);
  if (!p || !fs.existsSync(p)) return res.status(404).json({ ok: false, error: "Not found" });
  fs.unlinkSync(p);
  res.json({ ok: true });
});

// ---------- Files API ----------

app.post("/api/files", upload.array("files"), (req, res) => {
  const files = req.files || [];
  if (files.length === 0) return res.status(400).json({ ok: false, error: "No file was sent" });
  res.json({ ok: true, count: files.length });
});

app.get("/api/files", (req, res) => {
  const items = fs.readdirSync(FILES_DIR).map((fname) => {
    const p = path.join(FILES_DIR, fname);
    const stat = fs.statSync(p);
    return { filename: fname, size: stat.size, time: stat.mtime, mtime: stat.mtimeMs };
  });
  items.sort((a, b) => b.mtime - a.mtime);
  res.json({ items });
});

app.delete("/api/files/:filename", (req, res) => {
  const p = safePath(FILES_DIR, req.params.filename);
  if (!p || !fs.existsSync(p)) return res.status(404).json({ ok: false, error: "Not found" });
  fs.unlinkSync(p);
  res.json({ ok: true });
});

app.get("/api/files/:filename/download", (req, res) => {
  const p = safePath(FILES_DIR, req.params.filename);
  if (!p || !fs.existsSync(p)) return res.status(404).send("Not found");
  res.download(p);
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, "0.0.0.0", () => {
  const ip = getLocalIp();
  console.log("=".repeat(50));
  console.log("  Local upload server is running ✅");
  console.log(`  Open on this laptop:   http://127.0.0.1:${PORT}`);
  console.log(`  Open on your phone:    http://${ip}:${PORT}`);
  console.log("  (phone and laptop must be on the same Wi-Fi)");
  console.log("=".repeat(50));
});
