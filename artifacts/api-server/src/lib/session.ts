import { Request, Response, NextFunction } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

declare module "express" {
  interface Request {
    user?: typeof usersTable.$inferSelect | null;
    sessionUserId?: number;
  }
}

// Simple in-memory session store
const sessions = new Map<string, { userId: number; createdAt: Date }>();

export function createSession(userId: number): string {
  const token = crypto.randomUUID();
  sessions.set(token, { userId, createdAt: new Date() });
  return token;
}

export function destroySession(token: string): void {
  sessions.delete(token);
}

export function getSessionUserId(token: string): number | null {
  const session = sessions.get(token);
  if (!session) return null;
  return session.userId;
}

export async function sessionMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.session;
  if (!token) {
    req.user = null;
    return next();
  }
  const userId = getSessionUserId(token);
  if (!userId) {
    req.user = null;
    return next();
  }
  try {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
    req.user = user || null;
  } catch {
    req.user = null;
  }
  next();
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.user) {
    return res.status(401).json({ error: "Authentication required" });
  }
  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }
  next();
}
