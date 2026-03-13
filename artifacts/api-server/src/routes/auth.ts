import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, otpTable } from "@workspace/db";
import { eq, and, gt } from "drizzle-orm";
import { createSession, destroySession, requireAuth } from "../lib/session.js";

const router = Router();

// Send OTP (mock — returns OTP in response for dev)
router.post("/send-otp", async (req, res) => {
  try {
    const { phone, name } = req.body;
    if (!phone) return res.status(400).json({ error: "Phone required" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min

    // Delete old OTPs for this phone
    await db.delete(otpTable).where(eq(otpTable.phone, phone));

    // Insert new OTP
    await db.insert(otpTable).values({ phone, otp, expiresAt });

    console.log(`OTP for ${phone}: ${otp}`); // dev log

    // In production, send via SMS. For demo, include in response
    res.json({ message: `OTP sent to ${phone}`, otp: otp }); // remove otp from production
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send OTP" });
  }
});

// Verify OTP
router.post("/verify-otp", async (req, res) => {
  try {
    const { phone, otp, name } = req.body;
    if (!phone || !otp) return res.status(400).json({ error: "Phone and OTP required" });

    const DEMO_OTP = "123456";
    const isDemoOtp = otp === DEMO_OTP;

    if (!isDemoOtp) {
      const [otpRecord] = await db
        .select()
        .from(otpTable)
        .where(and(eq(otpTable.phone, phone), eq(otpTable.otp, otp), gt(otpTable.expiresAt, new Date())));

      if (!otpRecord) return res.status(400).json({ error: "Invalid or expired OTP" });

      // Clean up used OTP
      await db.delete(otpTable).where(eq(otpTable.id, otpRecord.id));
    }

    // Find or create user
    let [user] = await db.select().from(usersTable).where(eq(usersTable.phone, phone));
    if (!user) {
      const [newUser] = await db
        .insert(usersTable)
        .values({ phone, name: name || null, role: "user" })
        .returning();
      user = newUser;
    } else if (name && !user.name) {
      const [updated] = await db
        .update(usersTable)
        .set({ name })
        .where(eq(usersTable.id, user.id))
        .returning();
      user = updated;
    }

    const token = createSession(user.id);
    res.cookie("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
    });

    res.json({ user: { id: user.id, name: user.name, phone: user.phone, role: user.role, languagePreference: user.languagePreference } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Verification failed" });
  }
});

// Admin login
router.post("/admin-login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const adminUser = process.env.ADMIN_USERNAME || "admin";
    const adminPass = process.env.ADMIN_PASSWORD || "indoribabu@2024";

    if (username !== adminUser || password !== adminPass) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Find or create admin user record
    let [admin] = await db.select().from(usersTable).where(eq(usersTable.role, "admin"));
    if (!admin) {
      const [newAdmin] = await db
        .insert(usersTable)
        .values({ name: "Admin", phone: "+91admin", role: "admin" })
        .returning();
      admin = newAdmin;
    }

    const token = createSession(admin.id);
    res.cookie("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: "lax",
    });

    res.json({ user: { id: admin.id, name: admin.name, phone: admin.phone, role: admin.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
});

// Logout
router.post("/logout", (req, res) => {
  const token = req.cookies?.session;
  if (token) destroySession(token);
  res.clearCookie("session");
  res.json({ message: "Logged out" });
});

// Get current user
router.get("/me", requireAuth, (req, res) => {
  const u = req.user!;
  res.json({ id: u.id, name: u.name, phone: u.phone, role: u.role, languagePreference: u.languagePreference, createdAt: u.createdAt });
});

// Update profile
router.put("/profile", requireAuth, async (req, res) => {
  try {
    const { name, languagePreference } = req.body;
    const [updated] = await db
      .update(usersTable)
      .set({ name, languagePreference })
      .where(eq(usersTable.id, req.user!.id))
      .returning();
    res.json({ id: updated.id, name: updated.name, phone: updated.phone, role: updated.role, languagePreference: updated.languagePreference });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
});

export default router;
