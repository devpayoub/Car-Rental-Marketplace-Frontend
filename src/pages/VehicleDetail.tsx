import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Star, MapPin, Fuel, Gauge, Users, Settings2, Calendar, Check,
  ChevronRight, ChevronLeft, ArrowRight, Zap, Cog, User, Palette, DoorOpen
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { carService } from "@/api/cars/cars.api";
import { bookingService } from "@/api/bookings/bookings.api";
import { Car } from "@/api/types";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const VehicleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { toast } = useToast();

  const [car, setCar] = useState<Car | null>(null);
  const [similar, setSimilar] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [pickDate, setPickDate] = useState("");
  const [dropDate, setDropDate] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchCarDetails = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const response = await carService.getCar(Number(id));
        setCar(response.data);

        // Fetch similar cars (same category, different ID)
        try {
          const similarResponse = await carService.getAllCars({ category: response.data.category });
          setSimilar(similarResponse.data.filter(c => c.id !== response.data.id).slice(0, 4));
        } catch (err) {
          console.warn("Failed to fetch similar cars", err);
        }

      } catch (error) {
        console.error("Failed to fetch car details:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load vehicle details.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCarDetails();
  }, [id, toast]);

  const [customerPhone, setCustomerPhone] = useState(user?.phone || "");
  const [customerName, setCustomerName] = useState(user?.name || "");
  const [customerEmail, setCustomerEmail] = useState(user?.email || "");

  // Update fields when user changes (e.g. login)
  useEffect(() => {
    if (user) {
      setCustomerPhone(user.phone || "");
      setCustomerName(user.name || "");
      setCustomerEmail(user.email || "");
    }
  }, [user]);

  const handleRent = async () => {
    if (!isAuthenticated) {
      toast({
        title: "Please login",
        description: "You need to be logged in to book a car.",
      });
      navigate("/auth");
      return;
    }

    if (!pickDate || !dropDate || !customerPhone) {
      toast({
        variant: "destructive",
        title: "Information Required",
        description: "Please select dates and provide a contact phone number.",
      });
      return;
    }

    if (!car) return;

    setProcessing(true);
    try {
      await bookingService.createBooking({
        car: car.id,
        start_date: pickDate,
        end_date: dropDate,
        customer_phone: customerPhone,
        customer_name: customerName,
        customer_email: customerEmail,
      });

      toast({
        title: "Booking Successful!",
        description: "Your booking request has been sent.",
      });
      // Clear dates after successful booking
      setPickDate("");
      setDropDate("");

    } catch (error: any) {
      console.error("Booking failed", error);
      toast({
        variant: "destructive",
        title: "Booking Failed",
        description: error.response?.data?.detail || "Could not create booking. Please try again.",
      });
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">Vehicle not found</h1>
          <Link to="/vehicles" className="text-primary mt-4 inline-block">Browse all vehicles</Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Handle images array properly
  const images = car.images && car.images.length > 0
    ? car.images.map(img => img.image)
    : (car.primary_image ? [car.primary_image] : []);

  // Use agency details from the car object if available
  const agency = car.agency_details;

  const days = pickDate && dropDate
    ? Math.max(1, Math.ceil((new Date(dropDate).getTime() - new Date(pickDate).getTime()) / 86400000))
    : 1;

  // Type safe pricing
  const price = Number(car.price_per_day);

  // Parse features if string
  let featureList: string[] = [];
  if (typeof car.features === 'string') {
    featureList = car.features.split(',').map(f => f.trim());
  } else if (Array.isArray(car.features)) {
    featureList = car.features;
  } else if (typeof car.features === 'object' && car.features !== null) {
    featureList = Object.keys(car.features).filter(k => car.features[k]);
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-secondary/50 border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/vehicles" className="hover:text-foreground">Vehicles</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground">{car.title}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column */}
          <div className="flex-1">
            {/* Gallery */}
            <div className="mb-6">
              <div className="relative rounded-xl overflow-hidden mb-3 bg-secondary/20">
                {images.length > 0 ? (
                  <img
                    src={images[selectedImage]}
                    alt={car.title}
                    className="w-full h-[250px] sm:h-[350px] md:h-[400px] object-cover"
                  />
                ) : (
                  <div className="w-full h-[250px] sm:h-[350px] md:h-[400px] flex items-center justify-center text-muted-foreground">
                    No Image Available
                  </div>
                )}

                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImage(i => (i - 1 + images.length) % images.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/80 p-2 rounded-full hover:bg-background"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setSelectedImage(i => (i + 1) % images.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/80 p-2 rounded-full hover:bg-background"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-20 h-16 shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${i === selectedImage ? "border-primary" : "border-border"
                        }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & Info */}
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground">{car.title}</h1>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-primary text-primary" />
                      <span className="text-sm font-medium">5.0</span>
                      <span className="text-xs text-muted-foreground">(New)</span>
                    </div>
                    <span className="text-muted-foreground">•</span>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5" /> {car.location_city}, {car.location_country}
                    </div>
                  </div>
                </div>
                <div>
                  <span className="text-3xl font-extrabold text-primary">${price}</span>
                  <span className="text-muted-foreground">/day</span>
                </div>
              </div>
            </div>

            {/* Specs Grid */}
            <div className="bg-card border border-border rounded-xl p-5 mb-6">
              <h3 className="font-bold text-foreground mb-4">Specifications</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { icon: Gauge, label: "Mileage", value: `${car.mileage || 'N/A'} km` },
                  { icon: Fuel, label: "Fuel Type", value: car.fuel_type },
                  { icon: Settings2, label: "Transmission", value: car.transmission },
                  { icon: Users, label: "Seats", value: `${car.seats || '-'} Passengers` },
                  { icon: DoorOpen, label: "Doors", value: `${car.doors || '-'} Doors` },
                  { icon: Calendar, label: "Year", value: car.year.toString() },
                  { icon: Zap, label: "Engine", value: car.engine_power || 'N/A' },
                  { icon: Palette, label: "Color", value: car.color || 'N/A' },
                ].map(spec => (
                  <div key={spec.label} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                    <spec.icon className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">{spec.label}</p>
                      <p className="text-sm font-medium text-foreground">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            {car.description && (
              <div className="mb-6">
                <h3 className="font-bold text-foreground mb-3">Description</h3>
                <p className={`text-muted-foreground text-sm leading-relaxed ${!expanded ? "line-clamp-3" : ""}`}>
                  {car.description}
                </p>
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="text-primary text-sm font-semibold mt-2"
                >
                  {expanded ? "Show Less" : "Read More"}
                </button>
              </div>
            )}

            {/* Features */}
            {featureList.length > 0 && (
              <div className="mb-6">
                <h3 className="font-bold text-foreground mb-3">Features</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {featureList.map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary" /> {f}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column — Booking */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="bg-card border border-border rounded-xl p-5 sticky top-20">
              <h3 className="font-bold text-foreground mb-4">Rent This Car</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Pick-up Date</label>
                  <input
                    type="date"
                    value={pickDate}
                    onChange={e => setPickDate(e.target.value)}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Drop-off Date</label>
                  <input
                    type="date"
                    value={dropDate}
                    onChange={e => setDropDate(e.target.value)}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+216 55 555 555"
                    value={customerPhone}
                    onChange={e => setCustomerPhone(e.target.value)}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Additional Rates Info */}
                {(car.price_per_week || car.price_per_month || car.security_deposit) && (
                  <div className="bg-secondary/30 p-3 rounded-lg space-y-2 text-xs">
                    <p className="font-semibold text-foreground">Rates & Deposit</p>
                    {Number(car.price_per_week) > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Weekly Rate:</span>
                        <span>${Number(car.price_per_week)}</span>
                      </div>
                    )}
                    {Number(car.price_per_month) > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monthly Rate:</span>
                        <span>${Number(car.price_per_month)}</span>
                      </div>
                    )}
                    {Number(car.security_deposit) > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Security Deposit:</span>
                        <span>${Number(car.security_deposit)}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">${price} × {days} day{days > 1 ? "s" : ""}</span>
                    <span className="text-foreground font-medium">${price * days}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service Fee</span>
                    <span className="text-foreground font-medium">$25</span>
                  </div>
                  <div className="flex justify-between font-bold text-foreground border-t border-border pt-2">
                    <span>Total</span>
                    <span className="text-primary">${price * days + 25}</span>
                  </div>
                </div>

                <button
                  onClick={handleRent}
                  disabled={processing}
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {processing ? "Processing..." : "Rent Now"}
                </button>
                {agency && (
                  <Link
                    to={`/agencies/${agency.id}`}
                    className="flex items-center gap-2 justify-center text-sm text-muted-foreground hover:text-primary transition-colors mt-3"
                  >
                    {agency.logo ?
                      <img src={agency.logo} alt="" className="w-5 h-5 rounded-full object-cover" /> :
                      <User className="w-5 h-5 bg-secondary rounded-full p-1" />
                    }
                    <span>by {agency.name}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Similar Vehicles */}
        {similar.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Similar Vehicles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {similar.map(c => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default VehicleDetail;
