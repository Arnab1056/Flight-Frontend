import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Phone, Mail } from "lucide-react";
import type { Flight, FlightSearch, Airport } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

interface FlightResultsProps {
  flights: Flight[];
  searchParams: FlightSearch | null;
  isLoading: boolean;
}

export default function FlightResults({ flights, searchParams, isLoading }: FlightResultsProps) {
  const { toast } = useToast();
  const [timeLeft, setTimeLeft] = useState(39 * 60 + 20); // 39 minutes 20 seconds

  const { data: airports = [] } = useQuery({
    queryKey: ["/api/airports"],
    queryFn: () => api.airports.getAll(),
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getAirportByCode = (code: string) => {
    return airports.find(airport => airport.code === code);
  };

  const getDestinationName = () => {
    if (!searchParams) return "";
    const airport = getAirportByCode(searchParams.to);
    return airport ? airport.city : searchParams.to;
  };

  const handleBookFlight = (flight: Flight) => {
    toast({
      title: "Booking initiated",
      description: `Booking process for ${flight.airline} flight ${flight.flightNumber} would start here.`,
    });
  };

  const getAirlineColor = (airlineCode: string) => {
    switch (airlineCode) {
      case "PIA":
        return "bg-green-600";
      case "AA":
        return "bg-red-600";
      case "EK":
        return "bg-red-700";
      case "BA":
        return "bg-blue-800";
      default:
        return "bg-gray-600";
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <Skeleton className="h-8 w-64 mb-2" />
            <Skeleton className="h-4 w-32 mb-6" />
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="border border-gray-200 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <Skeleton className="w-12 h-12 rounded-lg" />
                      <div className="flex items-center space-x-8">
                        <Skeleton className="w-16 h-12" />
                        <Skeleton className="w-20 h-8" />
                        <Skeleton className="w-16 h-12" />
                      </div>
                    </div>
                    <div className="text-right">
                      <Skeleton className="w-20 h-8 mb-2" />
                      <Skeleton className="w-24 h-10" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-1">
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Flight Results */}
      <div className="lg:col-span-3">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-dark-text mb-2">
                Select your departing flight to "{getDestinationName()}"
              </h2>
              <p className="text-gray-600">{flights.length} Results found for you</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary-blue">{formatTime(timeLeft)}</div>
              <div className="text-sm text-gray-500">min sec</div>
            </div>
          </div>

          {flights.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">✈️</div>
              <h3 className="text-xl font-semibold text-dark-text mb-2">No flights found</h3>
              <p className="text-gray-600">No flights were found for your search criteria. Please try different dates or destinations.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {flights.map((flight) => (
                <div key={flight.id} className="border border-gray-200 rounded-xl p-6 hover:border-primary-blue hover:shadow-md transition-all">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                    <div className="flex items-center space-x-6">
                      {/* Airline Logo */}
                      <div className={`w-12 h-12 ${getAirlineColor(flight.airlineCode)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <span className="text-white font-bold text-sm">{flight.airlineCode}</span>
                      </div>
                      
                      {/* Flight Details */}
                      <div className="flex items-center space-x-8">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-dark-text">{flight.departureTime}</div>
                          <div className="text-sm text-gray-500">{searchParams?.from}</div>
                        </div>
                        
                        <div className="flex flex-col items-center">
                          <div className="text-sm text-gray-500 mb-1">{flight.duration}</div>
                          <div className="w-16 h-px bg-gray-300 relative">
                            <div className="absolute right-0 top-0 w-2 h-2 bg-gray-300 rounded-full transform -translate-y-1/2"></div>
                          </div>
                          <div className="text-sm text-gray-500 mt-1">
                            {flight.stops === 0 ? "Non stop" : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
                          </div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-2xl font-bold text-dark-text">{flight.arrivalTime}</div>
                          <div className="text-sm text-gray-500">{searchParams?.to}</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Price and Book Button */}
                    <div className="flex flex-col lg:items-end space-y-2">
                      <div className="text-sm text-gray-500">{flight.flightNumber}</div>
                      {flight.originalPrice && flight.originalPrice !== flight.price && (
                        <div className="text-sm text-gray-500 line-through">{flight.currency} {flight.originalPrice}</div>
                      )}
                      <div className="text-2xl font-bold text-dark-text">{flight.currency} {flight.price}</div>
                      <Button 
                        onClick={() => handleBookFlight(flight)}
                        className="bg-primary-blue text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all"
                      >
                        Book Now
                      </Button>
                    </div>
                  </div>
                  
                  {/* View Details */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <Button variant="ghost" size="sm" className="text-primary-blue hover:underline p-0">
                      <span>View details</span>
                      <ChevronDown className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Contact Information Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-6">
          <h3 className="font-semibold text-dark-text text-lg mb-4">Need Help?</h3>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-blue/10 rounded-full flex items-center justify-center">
                <Phone className="w-4 h-4 text-primary-blue" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Call us</p>
                <p className="font-medium text-dark-text">+99 568 568 65412</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-blue/10 rounded-full flex items-center justify-center">
                <Mail className="w-4 h-4 text-primary-blue" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email us</p>
                <p className="font-medium text-dark-text">tripbookingpk@gmail.com</p>
              </div>
            </div>
          </div>
          
          {/* Popular Destinations */}
          <div className="mt-8">
            <h4 className="font-semibold text-dark-text mb-4">Popular Destinations</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <img 
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=40" 
                  alt="Dubai cityscape" 
                  className="w-10 h-8 rounded object-cover"
                />
                <div>
                  <p className="font-medium text-dark-text text-sm">Dubai</p>
                  <p className="text-xs text-gray-500">From $299</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <img 
                  src="https://images.unsplash.com/photo-1549144511-f099e773c147?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=40" 
                  alt="Paris Eiffel Tower" 
                  className="w-10 h-8 rounded object-cover"
                />
                <div>
                  <p className="font-medium text-dark-text text-sm">Paris</p>
                  <p className="text-xs text-gray-500">From $459</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <img 
                  src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=40" 
                  alt="London Tower Bridge" 
                  className="w-10 h-8 rounded object-cover"
                />
                <div>
                  <p className="font-medium text-dark-text text-sm">London</p>
                  <p className="text-xs text-gray-500">From $389</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
