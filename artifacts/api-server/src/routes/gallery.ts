import { Router } from "express";
import { db } from "@workspace/db";
import { galleryTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAdmin } from "../lib/session.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const items = await db.select().from(galleryTable).orderBy(desc(galleryTable.createdAt));
    res.json(items.map(i => ({ ...i, gradient: i.gradient || [] })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch gallery" });
  }
});

router.post("/", requireAdmin, async (req, res) => {
  try {
    const { tourLabel, caption, imageUrl, gradient } = req.body;
    const [item] = await db
      .insert(galleryTable)
      .values({ tourLabel, caption, imageUrl, gradient: gradient || [] })
      .returning();
    res.status(201).json({ ...item, gradient: item.gradient || [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create gallery item" });
  }
});

router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(galleryTable).where(eq(galleryTable.id, id));
    res.json({ message: "Gallery item deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete gallery item" });
  }
});

export default router;
