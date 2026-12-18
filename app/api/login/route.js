import pool from "../../../lib/db";
import bcrypt from "bcryptjs";
import { createSession } from "../../../lib/session";
import { getIp, isLimited, recordFailure, clearFailures } from "../../../lib/ratelimit";

export async function POST(request) {
  try {
    const body = await request.json();

    const { password, rememberMe } = body;
const email = body.email?.trim().toLowerCase();


        if (!email || !password) {
      return Response.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

    const ip = getIp(request);

if (await isLimited(email, ip)) {
  return Response.json(
    { message: "Too many attempts. Try again in 15 minutes." },
    { status: 429 }
  );
}

        const [users] = await pool.execute(
      "SELECT id, name, email, password , role FROM users WHERE email = ?",
      [email]
    );

        if (users.length === 0) {
            await recordFailure(email, ip);
      return Response.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

        const user = users[0];

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

        if (!passwordMatch) {
            await recordFailure(email, ip);
      return Response.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }
    await clearFailures(email);
      await createSession(user.id,user.role, rememberMe);
        return Response.json({
      message: "Login successful!",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  }
  catch(error){ console.error("Login error:", error);

    return Response.json(
      { message: "Something went wrong during login" },
      { status: 500 }
    );
}
}