import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import pool from "./db";

const secret = new TextEncoder().encode(
  process.env.SESSION_SECRET
);
export async function createSession(userId, role,rememberMe) {
    const sessionId = randomUUID();
  const token = await new SignJWT({ userId,role,sessionId })

  .setProtectedHeader({ alg: "HS256" })
  .setIssuedAt()
  .setExpirationTime(rememberMe ? "7d" : "1d")
  .sign(secret);

 const expiresAt = new Date(
  Date.now() + (rememberMe ? 7 : 1) * 24 * 60 * 60 * 1000
);

await pool.execute(
  `INSERT INTO sessions (id, user_id, expires_at, remember_me)
   VALUES (?, ?, ?, ?)`,
  [sessionId, userId, expiresAt, rememberMe]
);


  const cookieStore = await cookies();

  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(rememberMe && { maxAge: 7 * 24 * 60 * 60 }),
  });
}


export async function verifySession() {
  const cookieStore = await cookies();

  const token = cookieStore.get("session")?.value;
  if (!token) {
  return null;
}

try {
  const { payload } = await jwtVerify(token, secret);

 if (!payload.userId || !payload.role || !payload.sessionId) {
  return null;
}

const [sessions] = await pool.execute(
  `SELECT id FROM sessions
   WHERE id = ? AND user_id = ?
   AND expires_at > NOW()
   AND revoked_at IS NULL`,
  [payload.sessionId, payload.userId]
);

if (sessions.length === 0) {
  return null;
}

return {
  userId: payload.userId,
   role: payload.role,
sessionId: payload.sessionId
};

} catch (error) {
  return null;
}

}

export async function deleteSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;

  if (token) {
  try {
    const { payload } = await jwtVerify(token, secret);

 if (payload.sessionId) {
  await pool.execute(
    `UPDATE sessions
     SET revoked_at = NOW()
     WHERE id = ?`,
    [payload.sessionId]
  );
}

  } catch (error) {
  }
}

  cookieStore.delete("session");
}




