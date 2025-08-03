import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const airports = pgTable("airports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  country: text("country").notNull(),
});

export const flights = pgTable("flights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  airline: text("airline").notNull(),
  airlineCode: text("airline_code").notNull(),
  flightNumber: text("flight_number").notNull(),
  fromAirportCode: text("from_airport_code").notNull(),
  toAirportCode: text("to_airport_code").notNull(),
  departureTime: text("departure_time").notNull(),
  arrivalTime: text("arrival_time").notNull(),
  duration: text("duration").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  originalPrice: decimal("original_price", { precision: 10, scale: 2 }),
  currency: text("currency").notNull().default("USD"),
  stops: integer("stops").notNull().default(0),
  aircraft: text("aircraft"),
  class: text("class").notNull().default("Economy"),
});

export const flightSearchSchema = z.object({
  from: z.string().min(3, "From airport is required"),
  to: z.string().min(3, "To airport is required"),
  departureDate: z.string().min(1, "Departure date is required"),
  returnDate: z.string().optional(),
  passengers: z.number().min(1).max(9).default(1),
  class: z.enum(["Economy", "Premium Economy", "Business", "First Class"]).default("Economy"),
  tripType: z.enum(["oneWay", "return", "multiCity"]).default("oneWay"),
});

export const insertAirportSchema = createInsertSchema(airports).omit({
  id: true,
});

export const insertFlightSchema = createInsertSchema(flights).omit({
  id: true,
});

export type Airport = typeof airports.$inferSelect;
export type Flight = typeof flights.$inferSelect;
export type InsertAirport = z.infer<typeof insertAirportSchema>;
export type InsertFlight = z.infer<typeof insertFlightSchema>;
export type FlightSearch = z.infer<typeof flightSearchSchema>;
