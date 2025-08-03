import { type Airport, type Flight, type InsertAirport, type InsertFlight } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Airport methods
  getAirports(): Promise<Airport[]>;
  getAirportByCode(code: string): Promise<Airport | undefined>;
  searchAirports(query: string): Promise<Airport[]>;
  createAirport(airport: InsertAirport): Promise<Airport>;
  
  // Flight methods
  searchFlights(params: {
    from: string;
    to: string;
    departureDate: string;
    returnDate?: string;
    passengers: number;
    class: string;
  }): Promise<Flight[]>;
  getFlightById(id: string): Promise<Flight | undefined>;
  createFlight(flight: InsertFlight): Promise<Flight>;
}

export class MemStorage implements IStorage {
  private airports: Map<string, Airport>;
  private flights: Map<string, Flight>;

  constructor() {
    this.airports = new Map();
    this.flights = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize airports
    const airportsData: InsertAirport[] = [
      { code: "DAC", name: "Hazrat Shahjalal International Airport", city: "Dhaka", country: "Bangladesh" },
      { code: "CXB", name: "Cox's Bazar Airport", city: "Cox's Bazar", country: "Bangladesh" },
      { code: "JFK", name: "John F. Kennedy International Airport", city: "New York", country: "United States" },
      { code: "LAX", name: "Los Angeles International Airport", city: "Los Angeles", country: "United States" },
      { code: "LHR", name: "London Heathrow Airport", city: "London", country: "United Kingdom" },
      { code: "CDG", name: "Charles de Gaulle Airport", city: "Paris", country: "France" },
      { code: "DXB", name: "Dubai International Airport", city: "Dubai", country: "United Arab Emirates" },
      { code: "SIN", name: "Singapore Changi Airport", city: "Singapore", country: "Singapore" },
      { code: "NRT", name: "Narita International Airport", city: "Tokyo", country: "Japan" },
      { code: "SYD", name: "Sydney Kingsford Smith Airport", city: "Sydney", country: "Australia" },
    ];

    airportsData.forEach(airport => {
      const id = randomUUID();
      this.airports.set(id, { ...airport, id });
    });

    // Initialize flights
    const flightsData: InsertFlight[] = [
      {
        airline: "Pakistan International Airlines",
        airlineCode: "PIA",
        flightNumber: "PK824",
        fromAirportCode: "DAC",
        toAirportCode: "CXB",
        departureTime: "20:00",
        arrivalTime: "24:00",
        duration: "4h",
        price: "499.00",
        originalPrice: "824.00",
        currency: "PAK",
        stops: 0,
        aircraft: "Boeing 737",
        class: "Economy",
      },
      {
        airline: "Air Arabia",
        airlineCode: "AA",
        flightNumber: "G9360",
        fromAirportCode: "DAC",
        toAirportCode: "CXB",
        departureTime: "15:00",
        arrivalTime: "19:30",
        duration: "4h 30min",
        price: "320.00",
        originalPrice: "360.00",
        currency: "PAK",
        stops: 0,
        aircraft: "Airbus A320",
        class: "Economy",
      },
      {
        airline: "Emirates",
        airlineCode: "EK",
        flightNumber: "EK582",
        fromAirportCode: "JFK",
        toAirportCode: "DXB",
        departureTime: "14:30",
        arrivalTime: "09:45",
        duration: "12h 15min",
        price: "899.00",
        originalPrice: "1299.00",
        currency: "USD",
        stops: 0,
        aircraft: "Airbus A380",
        class: "Economy",
      },
      {
        airline: "British Airways",
        airlineCode: "BA",
        flightNumber: "BA117",
        fromAirportCode: "JFK",
        toAirportCode: "LHR",
        departureTime: "22:00",
        arrivalTime: "09:15",
        duration: "7h 15min",
        price: "649.00",
        originalPrice: "849.00",
        currency: "USD",
        stops: 0,
        aircraft: "Boeing 777",
        class: "Economy",
      },
    ];

    flightsData.forEach(flight => {
      const id = randomUUID();
      this.flights.set(id, { ...flight, id });
    });
  }

  async getAirports(): Promise<Airport[]> {
    return Array.from(this.airports.values());
  }

  async getAirportByCode(code: string): Promise<Airport | undefined> {
    return Array.from(this.airports.values()).find(airport => airport.code === code);
  }

  async searchAirports(query: string): Promise<Airport[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.airports.values()).filter(airport =>
      airport.code.toLowerCase().includes(searchTerm) ||
      airport.name.toLowerCase().includes(searchTerm) ||
      airport.city.toLowerCase().includes(searchTerm)
    );
  }

  async createAirport(insertAirport: InsertAirport): Promise<Airport> {
    const id = randomUUID();
    const airport: Airport = { ...insertAirport, id };
    this.airports.set(id, airport);
    return airport;
  }

  async searchFlights(params: {
    from: string;
    to: string;
    departureDate: string;
    returnDate?: string;
    passengers: number;
    class: string;
  }): Promise<Flight[]> {
    return Array.from(this.flights.values()).filter(flight =>
      flight.fromAirportCode === params.from &&
      flight.toAirportCode === params.to &&
      flight.class === params.class
    );
  }

  async getFlightById(id: string): Promise<Flight | undefined> {
    return this.flights.get(id);
  }

  async createFlight(insertFlight: InsertFlight): Promise<Flight> {
    const id = randomUUID();
    const flight: Flight = { ...insertFlight, id };
    this.flights.set(id, flight);
    return flight;
  }
}

export const storage = new MemStorage();
