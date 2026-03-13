import { pgTable, serial, text, integer, numeric, timestamp, varchar, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const toursTable = pgTable("tours", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  titleEn: text("title_en"),
  destinations: jsonb("destinations").$type<string[]>().default([]),
  startDate: varchar("start_date", { length: 50 }),
  endDate: varchar("end_date", { length: 50 }),
  duration: varchar("duration", { length: 100 }),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  seats: integer("seats").notNull(),
  bookedSeats: integer("booked_seats").default(0),
  status: varchar("status", { length: 20 }).notNull().default("open"),
  category: varchar("category", { length: 100 }),
  highlights: jsonb("highlights").$type<string[]>().default([]),
  inclusions: jsonb("inclusions").$type<string[]>().default([]),
  exclusions: jsonb("exclusions").$type<string[]>().default([]),
  hotels: jsonb("hotels").$type<{city: string, nights: number}[]>().default([]),
  description: text("description"),
  image: varchar("image", { length: 100 }),
  gradient: jsonb("gradient").$type<string[]>().default([]),
  organizer: text("organizer"),
  phone: varchar("phone", { length: 20 }),
  paymentMode: varchar("payment_mode", { length: 20 }).default("both"),
  advancePercent: integer("advance_percent").default(10),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTourSchema = createInsertSchema(toursTable).omit({ id: true, createdAt: true });
export type InsertTour = z.infer<typeof insertTourSchema>;
export type Tour = typeof toursTable.$inferSelect;
