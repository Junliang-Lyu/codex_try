import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const users = new Map<string, string>();

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function generateToken(email: string): string {
  return Buffer.from(`${email}:${Date.now()}:${Math.random().toString(36).slice(2)}`).toString(
    "base64url",
  );
}

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "backend", timestamp: new Date().toISOString() });
});

app.post("/api/auth/register", (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const password = String(req.body?.password ?? "");

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Invalid email format." });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters." });
  }
  if (users.has(email)) {
    return res.status(409).json({ message: "Email already registered." });
  }

  users.set(email, password);
  return res.status(201).json({ token: generateToken(email) });
});

app.post("/api/auth/login", (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const password = String(req.body?.password ?? "");

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const storedPassword = users.get(email);
  if (!storedPassword || storedPassword !== password) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  return res.json({ token: generateToken(email) });
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
