import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import toursRouter from "./tours.js";
import bookingsRouter from "./bookings.js";
import galleryRouter from "./gallery.js";
import announcementsRouter from "./announcements.js";
import enquiriesRouter from "./enquiries.js";
import adminRouter from "./admin.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/tours", toursRouter);
router.use("/bookings", bookingsRouter);
router.use("/gallery", galleryRouter);
router.use("/announcements", announcementsRouter);
router.use("/enquiries", enquiriesRouter);
router.use("/admin", adminRouter);

export default router;
