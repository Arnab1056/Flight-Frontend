import { useState } from "react";
import FlightSearchForm from "@/components/flight-search-form";
import FlightResults from "@/components/flight-results";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Menu, ChevronDown, Plane } from "lucide-react";
import type { FlightSearch, Flight } from "@shared/schema";

export default function Home() {
  const [searchResults, setSearchResults] = useState<Flight[] | null>(null);
  const [searchParams, setSearchParams] = useState<FlightSearch | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (params: FlightSearch, results: Flight[]) => {
    setSearchParams(params);
    setSearchResults(results);
  };

  const handleSearchStart = () => {
    setIsSearching(true);
  };

  const handleSearchEnd = () => {
    setIsSearching(false);
  };

  return (
    <div className="min-h-screen bg-bg-light">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Menu */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="p-1 text-dark-text hover:text-primary-blue lg:hidden">
                <Menu className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-2">
                <Plane className="w-6 h-6 text-primary-blue" />
                <span className="text-xl font-semibold text-dark-text">Flight Booking</span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <div className="relative group">
                <Button variant="ghost" className="flex items-center space-x-1 text-dark-text hover:text-primary-blue">
                  <span>Customer Support</span>
                  <ChevronDown className="w-3 h-3" />
                </Button>
              </div>
              <a href="#" className="text-dark-text hover:text-primary-blue transition-colors">Explore</a>
            </nav>

            {/* User Section */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <img src="https://flagcdn.com/w20/us.png" alt="USA Flag" className="w-5 h-3" />
                <span className="text-sm text-dark-text">USA</span>
                <ChevronDown className="w-3 h-3 text-dark-text" />
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">HR</span>
                </div>
                <span className="hidden sm:block text-sm text-dark-text">HR Rumen</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section with Search Form */}
        <div className="mb-8">
          {/* Background Image Section */}
          <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden mb-8"
               style={{
                 backgroundImage: "url('https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=800')",
                 backgroundSize: "cover",
                 backgroundPosition: "center"
               }}>
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
            <div className="relative z-10 h-full flex flex-col justify-center px-8">
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Find Your Perfect Flight</h1>
              <p className="text-xl text-white/90 max-w-2xl">Discover amazing destinations at unbeatable prices. Book your next adventure today.</p>
            </div>
          </div>

          {/* Flight Search Form */}
          <FlightSearchForm 
            onSearch={handleSearch}
            onSearchStart={handleSearchStart}
            onSearchEnd={handleSearchEnd}
            isLoading={isSearching}
          />
        </div>

        {/* Quick Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-xl">$</span>
              </div>
              <div>
                <h3 className="font-semibold text-dark-text text-lg">Cheapest</h3>
                <p className="text-gray-600">Enjoy trip with the most affordable flight available!</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xl">⚡</span>
              </div>
              <div>
                <h3 className="font-semibold text-dark-text text-lg">Fastest</h3>
                <p className="text-gray-600">Get quickest flight to your destination!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Flight Results */}
        {searchResults !== null && (
          <FlightResults 
            flights={searchResults} 
            searchParams={searchParams}
            isLoading={isSearching}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
