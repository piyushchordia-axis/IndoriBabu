import { Router } from "express";
import { db } from "@workspace/db";
import { enquiriesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAdmin } from "../lib/session.js";

const router = Router();

router.get("/", requireAdmin, async (_req, res) => {
  try {
    const items = await db.select().from(enquiriesTable).orderBy(desc(enquiriesTable.createdAt));
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch enquiries" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, phone, destination, travelDate, groupSize, budget, message, type } = req.body;
    if (!name || !phone) return res.status(400).json({ error: "Name and phone required" });
    const [item] = await db
      .insert(enquiriesTable)
      .values({ name, phone, destination, travelDate, groupSize, budget, message, type: type || "custom", status: "open" })
      .returning();
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to submit enquiry" });
  }
});

router.put("/:id/status", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const [item] = await db
      .update(enquiriesTable)
      .set({ status })
      .where(eq(enquiriesTable.id, id))
      .returning();
    if (!item) return res.status(404).json({ error: "Enquiry not found" });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update enquiry" });
  }
});

export default router;
