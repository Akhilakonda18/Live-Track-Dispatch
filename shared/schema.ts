import { pgTable, text, serial, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const locations = pgTable("locations", {
  id: serial("id").primaryKey(),
  lat: numeric("lat").notNull(),
  lng: numeric("lng").notNull(),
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
  lat: z.number(),
  lng: z.number()
});

export type LocationUpdate = z.infer<typeof locationUpdateSchema>;
