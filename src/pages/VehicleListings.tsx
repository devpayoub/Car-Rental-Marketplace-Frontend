import { useState, useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LayoutGrid, List, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { brands, vehicleTypes, agencies } from "@/lib/carData";
import { Slider } from "@/components/ui/slider";
import { carService } from "@/api/cars/cars.api";
import { Car, CarFilters } from "@/api/types";
import { useToast } from "@/hooks/use-toast";

const fuelTypes = ["PETROL", "DIESEL", "ELECTRIC", "HYBRID"];
const transmissions = ["AUTOMATIC", "MANUAL"];

const VehicleListings = () => {
  const [searchParams] = useSearchParams();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { toast } = useToast();

  // Filters
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedFuel, setSelectedFuel] = useState<string[]>([]);
  const [selectedTransmission, setSelectedTransmission] = useState<string[]>([]);
  const [selectedAgencies, setSelectedAgencies] = useState<number[]>([]);
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [dateFrom, setDateFrom] = useState(searchParams.get("available_from") || "");
  const [dateTo, setDateTo] = useState(searchParams.get("available_to") || "");

  const toggleFilter = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);
  };

  useEffect(() => {
    const fetchCars = async () => {
      setLoading(true);
      try {
        const filters: CarFilters = {
          min_price: priceRange[0],
          max_price: priceRange[1],
          ordering: sort === 'default' ? undefined : sort,
          city: city || undefined,
          available_from: dateFrom || undefined,
          available_to: dateTo || undefined
        };

        if (selectedBrands.length > 0) filters.brand__icontains = selectedBrands.join(',');
        if (selectedTypes.length > 0) filters.category = selectedTypes[0];
        if (selectedFuel.length > 0) filters.fuel_type = selectedFuel[0];
        if (selectedTransmission.length > 0) filters.transmission = selectedTransmission[0];
        if (selectedAgencies.length > 0) filters.agency = selectedAgencies[0];

        const response = await carService.getAllCars(filters);
        let result = response.data;

        if (selectedBrands.length > 0) {
          result = result.filter(c => selectedBrands.some(b => c.brand.toLowerCase().includes(b.toLowerCase())));
        }

        setCars(result);
      } catch (error) {
        console.error("Failed to fetch cars:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load vehicles.",
        });
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchCars();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [selectedBrands, selectedTypes, selectedFuel, selectedTransmission, selectedAgencies, priceRange, sort, city, dateFrom, dateTo, toast]);


  const FilterCheckbox = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) => (
    <label className="flex items-center gap-2 cursor-pointer text-sm text-muted-foreground hover:text-foreground transition-colors">
      <input type="checkbox" checked={checked} onChange={onChange} className="accent-primary w-4 h-4 rounded" />
      {label}
    </label>
  );

  const Sidebar = () => (
    <div className="space-y-6">
      {/* Agencies */}
      <div>
        <h4 className="font-semibold text-foreground mb-3 text-sm">Agency</h4>
        <div className="space-y-2">
          {agencies.map(a => (
            <FilterCheckbox
              key={a.id}
              label={a.name}
              checked={selectedAgencies.includes(a.id)}
              onChange={() => {
                setSelectedAgencies(prev =>
                  prev.includes(a.id) ? prev.filter(v => v !== a.id) : [...prev, a.id]
                );
              }}
            />
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h4 className="font-semibold text-foreground mb-3 text-sm">Brand</h4>
        <div className="space-y-2">
          {brands.map(b => (
            <FilterCheckbox key={b} label={b} checked={selectedBrands.includes(b)} onChange={() => toggleFilter(selectedBrands, b, setSelectedBrands)} />
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h4 className="font-semibold text-foreground mb-3 text-sm">Price Range (per day)</h4>
        <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={1000} step={10} />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      {/* Type */}
      <div>
        <h4 className="font-semibold text-foreground mb-3 text-sm">Vehicle Type</h4>
        <div className="space-y-2">
          {vehicleTypes.map(t => (
            <FilterCheckbox key={t.name} label={t.name} checked={selectedTypes.includes(t.name)} onChange={() => toggleFilter(selectedTypes, t.name, setSelectedTypes)} />
          ))}
        </div>
      </div>

      {/* Fuel */}
      <div>
        <h4 className="font-semibold text-foreground mb-3 text-sm">Fuel Type</h4>
        <div className="space-y-2">
          {fuelTypes.map(f => (
            <FilterCheckbox key={f} label={f} checked={selectedFuel.includes(f)} onChange={() => toggleFilter(selectedFuel, f, setSelectedFuel)} />
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div>
        <h4 className="font-semibold text-foreground mb-3 text-sm">Transmission</h4>
        <div className="space-y-2">
          {transmissions.map(t => (
            <FilterCheckbox key={t} label={t} checked={selectedTransmission.includes(t)} onChange={() => toggleFilter(selectedTransmission, t, setSelectedTransmission)} />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-secondary/50 border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground">Vehicles</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Vehicle Listings</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-card border border-border rounded-xl p-5 sticky top-20">
              <h3 className="font-bold text-foreground mb-4">Filters</h3>
              <Sidebar />
            </div>
          </aside>

          {/* Mobile filter toggle */}
          <div className="lg:hidden fixed bottom-4 right-4 z-40">
            <button
              onClick={() => setFiltersOpen(true)}
              className="bg-primary text-primary-foreground p-3 rounded-full shadow-lg"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile filter drawer */}
          {filtersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/50" onClick={() => setFiltersOpen(false)} />
              <div className="absolute right-0 top-0 bottom-0 w-80 bg-card p-5 overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-foreground">Filters</h3>
                  <button onClick={() => setFiltersOpen(false)}><X className="w-5 h-5" /></button>
                </div>
                <Sidebar />
              </div>
            </div>
          )}

          {/* Listings */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">{cars.length} vehicles found</p>
              <div className="flex items-center gap-3">
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="default">Default</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
                <div className="flex border border-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setView("grid")}
                    className={`p-2 ${view === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent"}`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setView("list")}
                    className={`p-2 ${view === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent"}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="h-80 bg-secondary/50 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : (
              <div className={view === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                : "flex flex-col gap-4"
              }>
                {cars.map(car => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            )}

            {!loading && cars.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                <p className="text-lg font-medium">No vehicles found</p>
                <p className="text-sm mt-1">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default VehicleListings;
