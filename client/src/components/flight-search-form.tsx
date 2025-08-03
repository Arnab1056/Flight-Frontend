import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { flightSearchSchema, type FlightSearch, type Airport, type Flight } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useQuery, useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeftRight, Search, Plane, PlaneLanding, PlaneTakeoff } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface FlightSearchFormProps {
  onSearch: (params: FlightSearch, results: Flight[]) => void;
  onSearchStart: () => void;
  onSearchEnd: () => void;
  isLoading: boolean;
}

export default function FlightSearchForm({ onSearch, onSearchStart, onSearchEnd, isLoading }: FlightSearchFormProps) {
  const { toast } = useToast();
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);

  const form = useForm<FlightSearch>({
    resolver: zodResolver(flightSearchSchema),
    defaultValues: {
      from: "DAC",
      to: "CXB",
      departureDate: "2024-03-20",
      returnDate: "2024-03-28",
      passengers: 2,
      class: "Economy",
      tripType: "return",
    },
  });

  const tripType = form.watch("tripType");

  const { data: airports = [] } = useQuery({
    queryKey: ["/api/airports"],
    queryFn: () => api.airports.getAll(),
  });

  const searchFlightsMutation = useMutation({
    mutationFn: (params: FlightSearch) => api.flights.search(params),
    onMutate: () => {
      onSearchStart();
    },
    onSuccess: (flights, params) => {
      onSearch(params, flights);
      if (flights.length === 0) {
        toast({
          title: "No flights found",
          description: "No flights were found for your search criteria. Please try different dates or destinations.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Search completed",
          description: `Found ${flights.length} flight${flights.length === 1 ? '' : 's'} for your search.`,
        });
      }
    },
    onError: (error: any) => {
      toast({
        title: "Search failed",
        description: error.message || "Failed to search flights. Please try again.",
        variant: "destructive",
      });
    },
    onSettled: () => {
      onSearchEnd();
    },
  });

  const handleSubmit = (data: FlightSearch) => {
    searchFlightsMutation.mutate(data);
  };

  const handleSwapAirports = () => {
    const fromValue = form.getValues("from");
    const toValue = form.getValues("to");
    form.setValue("from", toValue);
    form.setValue("to", fromValue);
  };

  const getAirportDisplay = (code: string) => {
    const airport = airports.find(a => a.code === code);
    return airport ? `${airport.city} (${airport.code})` : code;
  };

  const getAirportDetails = (code: string) => {
    const airport = airports.find(a => a.code === code);
    return airport ? `${airport.code}, ${airport.name}` : "";
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 lg:p-8 -mt-16 relative z-20 mx-4 lg:mx-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          {/* Trip Type Selection */}
          <FormField
            control={form.control}
            name="tripType"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    value={field.value}
                    className="flex flex-wrap gap-4 mb-6"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="oneWay" id="oneWay" />
                      <Label htmlFor="oneWay" className="text-dark-text font-medium cursor-pointer">One Way</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="return" id="return" />
                      <Label htmlFor="return" className="text-dark-text font-medium cursor-pointer">Return</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="multiCity" id="multiCity" />
                      <Label htmlFor="multiCity" className="text-dark-text font-medium cursor-pointer">Multi City</Label>
                    </div>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Main Search Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {/* From */}
            <div className="lg:col-span-1">
              <FormField
                control={form.control}
                name="from"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-dark-text">From</FormLabel>
                    <Popover open={fromOpen} onOpenChange={setFromOpen}>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={fromOpen}
                            className="w-full justify-between h-12 px-4 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                          >
                            <div className="flex items-center space-x-2">
                              <PlaneTakeoff className="w-4 h-4 text-gray-400" />
                              <span>{getAirportDisplay(field.value)}</span>
                            </div>
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-full p-0">
                        <Command>
                          <CommandInput placeholder="Search airports..." />
                          <CommandEmpty>No airport found.</CommandEmpty>
                          <CommandGroup>
                            {airports.map((airport) => (
                              <CommandItem
                                key={airport.id}
                                value={airport.code}
                                onSelect={(value) => {
                                  form.setValue("from", value.toUpperCase());
                                  setFromOpen(false);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    field.value === airport.code ? "opacity-100" : "opacity-0"
                                  )}
                                />
                                <div>
                                  <div className="font-medium">{airport.city} ({airport.code})</div>
                                  <div className="text-sm text-gray-500">{airport.name}</div>
                                </div>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <p className="text-xs text-gray-500 mt-1">{getAirportDetails(field.value)}</p>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Swap Button */}
            <div className="lg:col-span-1 flex justify-center items-end pb-4">
              <Button 
                type="button" 
                variant="ghost"
                size="sm"
                onClick={handleSwapAirports}
                className="p-3 text-primary-blue hover:bg-primary-blue/10 rounded-full transition-all"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </Button>
            </div>

            {/* To */}
            <div className="lg:col-span-1">
              <FormField
                control={form.control}
                name="to"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-dark-text">To</FormLabel>
                    <Popover open={toOpen} onOpenChange={setToOpen}>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={toOpen}
                            className="w-full justify-between h-12 px-4 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                          >
                            <div className="flex items-center space-x-2">
                              <PlaneLanding className="w-4 h-4 text-gray-400" />
                              <span>{getAirportDisplay(field.value)}</span>
                            </div>
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-full p-0">
                        <Command>
                          <CommandInput placeholder="Search airports..." />
                          <CommandEmpty>No airport found.</CommandEmpty>
                          <CommandGroup>
                            {airports.map((airport) => (
                              <CommandItem
                                key={airport.id}
                                value={airport.code}
                                onSelect={(value) => {
                                  form.setValue("to", value.toUpperCase());
                                  setToOpen(false);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    field.value === airport.code ? "opacity-100" : "opacity-0"
                                  )}
                                />
                                <div>
                                  <div className="font-medium">{airport.city} ({airport.code})</div>
                                  <div className="text-sm text-gray-500">{airport.name}</div>
                                </div>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <p className="text-xs text-gray-500 mt-1">{getAirportDetails(field.value)}</p>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Departure Date */}
            <div className="lg:col-span-1">
              <FormField
                control={form.control}
                name="departureDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-dark-text">Departure Date</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        {...field}
                        className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                      />
                    </FormControl>
                    <p className="text-xs text-gray-500 mt-1">
                      {field.value && new Date(field.value).toLocaleDateString('en-US', { 
                        day: 'numeric',
                        month: 'long',
                        weekday: 'long'
                      })}
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Return Date */}
            <div className="lg:col-span-1">
              <FormField
                control={form.control}
                name="returnDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-dark-text">Return Date</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        {...field}
                        disabled={tripType === "oneWay"}
                        className={cn(
                          "w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all",
                          tripType === "oneWay" && "opacity-50 cursor-not-allowed"
                        )}
                      />
                    </FormControl>
                    <p className="text-xs text-gray-500 mt-1">
                      {field.value && tripType !== "oneWay" && new Date(field.value).toLocaleDateString('en-US', { 
                        day: 'numeric',
                        month: 'long',
                        weekday: 'long'
                      })}
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Additional Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Passengers */}
            <FormField
              control={form.control}
              name="passengers"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-dark-text">Passengers</FormLabel>
                  <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value.toString()}>
                    <FormControl>
                      <SelectTrigger className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1">1 Passenger</SelectItem>
                      <SelectItem value="2">2 Passengers</SelectItem>
                      <SelectItem value="3">3 Passengers</SelectItem>
                      <SelectItem value="4">4 Passengers</SelectItem>
                      <SelectItem value="5">5 Passengers</SelectItem>
                      <SelectItem value="6">6 Passengers</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Adults (display only, same as passengers for simplicity) */}
            <div>
              <Label className="text-sm font-medium text-dark-text">Adults</Label>
              <div className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50">
                <span className="text-dark-text">{form.watch("passengers")} Adult{form.watch("passengers") > 1 ? 's' : ''}</span>
              </div>
            </div>

            {/* Class */}
            <FormField
              control={form.control}
              name="class"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-dark-text">Class</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Economy">Economy</SelectItem>
                      <SelectItem value="Premium Economy">Premium Economy</SelectItem>
                      <SelectItem value="Business">Business</SelectItem>
                      <SelectItem value="First Class">First Class</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Search Button */}
          <div className="flex justify-center">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-primary-blue text-white px-12 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 focus:ring-4 focus:ring-primary-blue/20 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <Search className="w-5 h-5 mr-2" />
              {isLoading ? "Searching..." : "Search Flight"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
