import { Router } from "express";
import { db } from "@workspace/db";
import { bookingsTable, toursTable, usersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth, requireAdmin } from "../lib/session.js";

const router = Router();

function formatBooking(b: typeof bookingsTable.$inferSelect, tourTitle?: string, userName?: string, userPhone?: string) {
  return {
    ...b,
    totalAmount: Number(b.totalAmount),
    paidAmount: Number(b.paidAmount),
    tourTitle: tourTitle || undefined,
    userName: userName || undefined,
    userPhone: userPhone || undefined,
    bookedOn: b.bookedOn?.toISOString() || undefined,
  };
}

// Get bookings
router.get("/", requireAuth, async (req, res) => {
  try {
    const user = req.user!;
    if (user.role === "admin") {
      const all = await db.select().from(bookingsTable).orderBy(desc(bookingsTable.bookedOn));
      // Enrich with tour/user info
      const enriched = await Promise.all(all.map(async b => {
        const [tour] = await db.select().from(toursTable).where(eq(toursTable.id, b.tourId));
        const [u] = await db.select().from(usersTable).where(eq(usersTable.id, b.userId));
        return formatBooking(b, tour?.title, u?.name || undefined, u?.phone || undefined);
      }));
      return res.json(enriched);
    } else {
      const myBookings = await db.select().from(bookingsTable)
        .where(eq(bookingsTable.userId, user.id))
        .orderBy(desc(bookingsTable.bookedOn));
      const enriched = await Promise.all(myBookings.map(async b => {
        const [tour] = await db.select().from(toursTable).where(eq(toursTable.id, b.tourId));
        return formatBooking(b, tour?.title);
      }));
      return res.json(enriched);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// Create booking
router.post("/", requireAuth, async (req, res) => {
  try {
    const { tourId, members, paymentType } = req.body;
    const user = req.user!;

    const [tour] = await db.select().from(toursTable).where(eq(toursTable.id, tourId));
    if (!tour) return res.status(404).json({ error: "Tour not found" });
    if (tour.status === "sold_out") return res.status(400).json({ error: "Tour is sold out" });

    const price = Number(tour.price);
    const totalAmount = price * members;
    const advancePct = tour.advancePercent || 10;
    const paidAmount = paymentType === "advance" ? totalAmount * (advancePct / 100) : totalAmount;

    const bookingRef = `IB${new Date().getFullYear()}${String(Date.now()).slice(-5)}`;

    const [booking] = await db
      .insert(bookingsTable)
      .values({
        bookingRef,
        tourId,
        userId: user.id,
        members,
        totalAmount: String(totalAmount),
        paidAmount: String(paidAmount),
        paymentType,
        status: "pending",
        paymentStatus: paymentType === "full" ? "fully_paid" : "advance_paid",
        departureDate: tour.startDate || undefined,
      })
      .returning();

    // Update booked seats
    await db
      .update(toursTable)
      .set({ bookedSeats: (tour.bookedSeats || 0) + members })
      .where(eq(toursTable.id, tourId));

    res.status(201).json(formatBooking(booking, tour.title));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create booking" });
  }
});

// Get single booking
router.get("/:id", requireAuth, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, id));
    if (!booking) return res.status(404).json({ error: "Booking not found" });
    const [tour] = await db.select().from(toursTable).where(eq(toursTable.id, booking.tourId));
    res.json(formatBooking(booking, tour?.title));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch booking" });
  }
});

// Update booking status (admin)
router.put("/:id/status", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const [booking] = await db
      .update(bookingsTable)
      .set({ status })
      .where(eq(bookingsTable.id, id))
      .returning();
    if (!booking) return res.status(404).json({ error: "Booking not found" });
    const [tour] = await db.select().from(toursTable).where(eq(toursTable.id, booking.tourId));
    res.json(formatBooking(booking, tour?.title));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update booking" });
  }
});

// Pay balance
router.post("/:id/pay-balance", requireAuth, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, id));
    if (!booking) return res.status(404).json({ error: "Booking not found" });
    if (booking.userId !== req.user!.id && req.user!.role !== "admin") {
      return res.status(403).json({ error: "Not authorized" });
    }

    const [updated] = await db
      .update(bookingsTable)
      .set({
        paidAmount: booking.totalAmount,
        paymentStatus: "fully_paid",
      })
      .where(eq(bookingsTable.id, id))
      .returning();

    const [tour] = await db.select().from(toursTable).where(eq(toursTable.id, booking.tourId));
    res.json(formatBooking(updated, tour?.title));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to process payment" });
  }
});

export default router;
