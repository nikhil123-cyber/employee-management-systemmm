import pool from "./db";

const WINDOW_MINUTES = 15;
const MAX_PER_EMAIL = 5;
const MAX_PER_IP = 20;

export function getIp(request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"
  );
}

export async function isLimited(email, ip) {
  const [rows] = await pool.execute(
    `SELECT
       COALESCE(SUM(email = ?), 0) AS byEmail,
       COALESCE(SUM(ip = ?), 0) AS byIp
     FROM login_attempts
     WHERE attempted_at > DATE_SUB(NOW(), INTERVAL ? MINUTE)
       AND (email = ? OR ip = ?)`,
    [email, ip, WINDOW_MINUTES, email, ip]
  );
  return (
    Number(rows[0].byEmail) >= MAX_PER_EMAIL ||
    Number(rows[0].byIp) >= MAX_PER_IP
  );
}

export async function recordFailure(email, ip) {
  await pool.execute(
    "INSERT INTO login_attempts (email, ip) VALUES (?, ?)",
    [email, ip]
  );
}

export async function clearFailures(email) {
  await pool.execute("DELETE FROM login_attempts WHERE email = ?", [email]);
}