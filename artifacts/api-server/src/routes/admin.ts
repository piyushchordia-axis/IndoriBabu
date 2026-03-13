import { Router } from "express";
import { db } from "@workspace/db";
import { bookingsTable, toursTable, enquiriesTable, usersTable } from "@workspace/db";
import { eq, sum, count, desc } from "drizzle-orm";
import { requireAdmin } from "../lib/session.js";

const router = Router();

router.get("/stats", requireAdmin, async (_req, res) => {
  try {
    const [revenueResult] = await db.select({ total: sum(bookingsTable.paidAmount) }).from(bookingsTable);
    const [bookingCount] = await db.select({ total: count() }).from(bookingsTable);
    const activeTours = await db.select().from(toursTable).where(eq(toursTable.status, "open"));
    const [pendingEnquiries] = await db.select({ total: count() }).from(enquiriesTable).where(eq(enquiriesTable.status, "open"));
    const confirmedBookings = await db.select().from(bookingsTable).where(eq(bookingsTable.status, "confirmed"));
    const cancelledBookings = await db.select().from(bookingsTable).where(eq(bookingsTable.status, "cancelled"));

    const recentRaw = await db.select().from(bookingsTable).orderBy(desc(bookingsTable.bookedOn)).limit(5);
    const recentBookings = await Promise.all(recentRaw.map(async b => {
      const [tour] = await db.select().from(toursTable).where(eq(toursTable.id, b.tourId));
      const [user] = await db.select().from(usersTable).where(eq(usersTable.id, b.userId));
      return {
        ...b,
        totalAmount: Number(b.totalAmount),
        paidAmount: Number(b.paidAmount),
        tourTitle: tour?.title,
        userName: user?.name || undefined,
        userPhone: user?.phone || undefined,
        bookedOn: b.bookedOn?.toISOString(),
      };
    }));

    res.json({
      totalRevenue: Number(revenueResult.total || 0),
      totalBookings: Number(bookingCount.total || 0),
      activeTours: activeTours.length,
      pendingEnquiries: Number(pendingEnquiries.total || 0),
      confirmedBookings: confirmedBookings.length,
      cancelledBookings: cancelledBookings.length,
      recentBookings,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

export default router;
