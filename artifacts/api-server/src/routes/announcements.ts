import { Router } from "express";
import { db } from "@workspace/db";
import { announcementsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAdmin } from "../lib/session.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const items = await db.select().from(announcementsTable).orderBy(desc(announcementsTable.createdAt));
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});

router.post("/", requireAdmin, async (req, res) => {
  try {
    const { title, body, urgent, icon, colorTheme } = req.body;
    const [item] = await db
      .insert(announcementsTable)
      .values({ title, body, urgent: urgent || false, icon, colorTheme })
      .returning();
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create announcement" });
  }
});

router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(announcementsTable).where(eq(announcementsTable.id, id));
    res.json({ message: "Announcement deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete announcement" });
  }
});

export default router;
