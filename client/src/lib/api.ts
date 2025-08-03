import { apiRequest } from "./queryClient";
import type { Airport, Flight, FlightSearch } from "@shared/schema";

export const api = {
  airports: {
    getAll: async (): Promise<Airport[]> => {
      const res = await apiRequest("GET", "/api/airports");
      return res.json();
    },
    search: async (query: string): Promise<Airport[]> => {
      const res = await apiRequest("GET", `/api/airports/search?q=${encodeURIComponent(query)}`);
      return res.json();
    },
    getByCode: async (code: string): Promise<Airport> => {
      const res = await apiRequest("GET", `/api/airports/${code}`);
      return res.json();
    },
  },
  flights: {
    search: async (params: FlightSearch): Promise<Flight[]> => {
      const res = await apiRequest("POST", "/api/flights/search", params);
      return res.json();
    },
    getById: async (id: string): Promise<Flight> => {
      const res = await apiRequest("GET", `/api/flights/${id}`);
      return res.json();
    },
  },
};
