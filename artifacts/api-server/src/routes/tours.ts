import { Router } from "express";
import { db } from "@workspace/db";
import { toursTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../lib/session.js";

const router = Router();

function formatTour(t: typeof toursTable.$inferSelect) {
  return {
    ...t,
    price: Number(t.price),
    destinations: t.destinations || [],
    highlights: t.highlights || [],
    inclusions: t.inclusions || [],
    exclusions: t.exclusions || [],
    hotels: t.hotels || [],
    gradient: t.gradient || [],
  };
}

// Get all tours
router.get("/", async (req, res) => {
  try {
    const { status, category } = req.query;
    let query = db.select().from(toursTable);
    const tours = await query;
    let result = tours;
    if (status) result = result.filter(t => t.status === status);
    if (category) result = result.filter(t => t.category === category);
    res.json(result.map(formatTour));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch tours" });
  }
});

// Get single tour
router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [tour] = await db.select().from(toursTable).where(eq(toursTable.id, id));
    if (!tour) return res.status(404).json({ error: "Tour not found" });
    res.json(formatTour(tour));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch tour" });
  }
});

// Create tour (admin)
router.post("/", requireAdmin, async (req, res) => {
  try {
    const data = req.body;
    const [tour] = await db
      .insert(toursTable)
      .values({
        title: data.title,
        titleEn: data.titleEn,
        destinations: data.destinations || [],
        startDate: data.startDate,
        endDate: data.endDate,
        duration: data.duration,
        price: data.price,
        seats: data.seats,
        bookedSeats: 0,
        status: data.status || "open",
        category: data.category,
        highlights: data.highlights || [],
        inclusions: data.inclusions || [],
        exclusions: data.exclusions || [],
        hotels: data.hotels || [],
        description: data.description,
        image: data.image,
        gradient: data.gradient || [],
        organizer: data.organizer,
        phone: data.phone,
        paymentMode: data.paymentMode || "both",
        advancePercent: data.advancePercent || 10,
      })
      .returning();
    res.status(201).json(formatTour(tour));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create tour" });
  }
});

// Update tour (admin)
router.put("/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const data = req.body;
    const [tour] = await db
      .update(toursTable)
      .set({
        title: data.title,
        titleEn: data.titleEn,
        destinations: data.destinations,
        startDate: data.startDate,
        endDate: data.endDate,
        duration: data.duration,
        price: data.price,
        seats: data.seats,
        status: data.status,
        category: data.category,
        highlights: data.highlights,
        inclusions: data.inclusions,
        exclusions: data.exclusions,
        hotels: data.hotels,
        description: data.description,
        image: data.image,
        gradient: data.gradient,
        organizer: data.organizer,
        phone: data.phone,
        paymentMode: data.paymentMode,
        advancePercent: data.advancePercent,
      })
      .where(eq(toursTable.id, id))
      .returning();
    if (!tour) return res.status(404).json({ error: "Tour not found" });
    res.json(formatTour(tour));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update tour" });
  }
});

// Delete tour (admin)
router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(toursTable).where(eq(toursTable.id, id));
    res.json({ message: "Tour deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete tour" });
  }
});

export default router;
