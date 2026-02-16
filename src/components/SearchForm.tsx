import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Calendar, Search } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const SearchForm = () => {
  const [pickUp, setPickUp] = useState("");
  const [dropOff, setDropOff] = useState("");
  const [pickDate, setPickDate] = useState("");
  const [dropDate, setDropDate] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (pickUp) params.append("city", pickUp);
    if (pickDate) params.append("available_from", pickDate);
    if (dropDate) params.append("available_to", dropDate);

    navigate(`/vehicles?${params.toString()}`);
  };

  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList className="bg-secondary/80 mb-4">
        <TabsTrigger value="all">All Cars</TabsTrigger>
        <TabsTrigger value="new">New</TabsTrigger>
        <TabsTrigger value="used">Used</TabsTrigger>
      </TabsList>

      <TabsContent value="all" className="mt-0">
        <div className="bg-card/90 backdrop-blur-md border border-border rounded-xl p-4 md:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Pick-up Location (City)"
                value={pickUp}
                onChange={e => setPickUp(e.target.value)}
                className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Drop-off Location"
                value={dropOff}
                onChange={e => setDropOff(e.target.value)}
                className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="date"
                value={pickDate}
                onChange={e => setPickDate(e.target.value)}
                className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="date"
                value={dropDate}
                onChange={e => setDropDate(e.target.value)}
                className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-primary text-primary-foreground rounded-lg py-3 font-semibold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" /> Find a Vehicle
            </button>
          </div>
        </div>
      </TabsContent>
      <TabsContent value="new" className="mt-0">
        <div className="bg-card/90 backdrop-blur-md border border-border rounded-xl p-4 md:p-6 text-center text-muted-foreground">
          Search for new vehicles coming soon
        </div>
      </TabsContent>
      <TabsContent value="used" className="mt-0">
        <div className="bg-card/90 backdrop-blur-md border border-border rounded-xl p-4 md:p-6 text-center text-muted-foreground">
          Search for used vehicles coming soon
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default SearchForm;
