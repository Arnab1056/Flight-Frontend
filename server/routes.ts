import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { flightSearchSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all airports
  app.get("/api/airports", async (req, res) => {
    try {
      const airports = await storage.getAirports();
      res.json(airports);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch airports" });
    }
  });

  // Search airports
  app.get("/api/airports/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Query parameter 'q' is required" });
      }
      const airports = await storage.searchAirports(query);
      res.json(airports);
    } catch (error) {
      res.status(500).json({ message: "Failed to search airports" });
    }
  });

  // Get airport by code
  app.get("/api/airports/:code", async (req, res) => {
    try {
      const airport = await storage.getAirportByCode(req.params.code);
      if (!airport) {
        return res.status(404).json({ message: "Airport not found" });
      }
      res.json(airport);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch airport" });
    }
  });

  // Search flights
  app.post("/api/flights/search", async (req, res) => {
    try {
      const searchParams = flightSearchSchema.parse(req.body);
      
      // Validate that from and to airports are different
      if (searchParams.from === searchParams.to) {
        return res.status(400).json({ 
          message: "Departure and destination airports cannot be the same" 
        });
      }

      // Validate dates
      const departureDate = new Date(searchParams.departureDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (departureDate < today) {
        return res.status(400).json({ 
          message: "Departure date cannot be in the past" 
        });
      }

      if (searchParams.returnDate) {
        const returnDate = new Date(searchParams.returnDate);
        if (returnDate < departureDate) {
          return res.status(400).json({ 
            message: "Return date cannot be earlier than departure date" 
          });
        }
      }

      const flights = await storage.searchFlights({
        from: searchParams.from,
        to: searchParams.to,
        departureDate: searchParams.departureDate,
        returnDate: searchParams.returnDate,
        passengers: searchParams.passengers,
        class: searchParams.class,
      });

      res.json(flights);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid search parameters",
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to search flights" });
    }
  });

  // Get flight by ID
  app.get("/api/flights/:id", async (req, res) => {
    try {
      const flight = await storage.getFlightById(req.params.id);
      if (!flight) {
        return res.status(404).json({ message: "Flight not found" });
      }
      res.json(flight);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch flight" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
