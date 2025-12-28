import { pgTable, text, serial, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const locations = pgTable("locations", {
  id: serial("id").primaryKey(),
  trackingId: text("tracking_id").notNull().unique(),
  lat: numeric("lat").notNull(),
  lng: numeric("lng").notNull(),
  driverName: text("driver_name"),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertLocationSchema = createInsertSchema(locations).omit({ 
  id: true,
  timestamp: true 
});

export type Location = typeof locations.$inferSelect;
export type InsertLocation = z.infer<typeof insertLocationSchema>;

// Socket.io payload types
export const locationUpdateSchema = z.object({
  trackingId: z.string(),
  lat: z.number(),
  lng: z.number(),
  driverName: z.string().optional()
});

export type LocationUpdate = z.infer<typeof locationUpdateSchema>;
