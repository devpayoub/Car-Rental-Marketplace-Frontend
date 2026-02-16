import { useParams, Link } from "react-router-dom";
import { Star, MapPin, Phone, Mail, BadgeCheck, ChevronRight, Calendar, User, Globe } from "lucide-react";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { agencyService } from "@/api/agency/agency.api";
import { carService } from "@/api/cars/cars.api";
import { Agency, Car } from "@/api/types";
import { useToast } from "@/hooks/use-toast";

const AgencyProfile = () => {
  const { id } = useParams();
  const [agency, setAgency] = useState<Agency | null>(null);
  const [fleet, setFleet] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchAgencyData = async () => {
      if (!id) return;

      try {
        const agencyId = parseInt(id);
        const [agencyRes, fleetRes] = await Promise.all([
          agencyService.getAgency(agencyId),
          carService.getAllCars({ agency: agencyId })
        ]);

        setAgency(agencyRes.data);
        setFleet(fleetRes.data);
      } catch (error) {
        console.error("Failed to fetch agency data:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load agency details or fleet.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAgencyData();
  }, [id, toast]);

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

  if (!agency) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">Agency not found</h1>
          <Link to="/agencies" className="text-primary mt-4 inline-block">Browse all agencies</Link>
        </div>
        <Footer />
      </div>
    );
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
            <Link to="/agencies" className="hover:text-foreground">Agencies</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground">{agency.name}</span>
          </div>
        </div>
      </div>

      {/* Cover & Profile */}
      <div className="relative">
        <div className="h-48 md:h-64 overflow-hidden bg-primary/10">
          {/* Placeholder for cover image if API adds it later */}
          <div className="w-full h-full flex items-center justify-center text-primary/20">
            <MapPin className="w-24 h-24" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        </div>
        <div className="container mx-auto px-4">
          <div className="relative -mt-12 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
            <div className="w-24 h-24 rounded-xl border-4 border-background bg-card flex items-center justify-center overflow-hidden">
              {agency.logo ? <img src={agency.logo} alt="" className="w-full h-full object-cover" /> : <User className="w-10 h-10 text-muted-foreground" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">{agency.name}</h1>
                {agency.status === 'APPROVED' && <BadgeCheck className="w-6 h-6 text-primary" />}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="font-medium text-foreground">5.0</span>
                  <span>(New)</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{agency.location_city}, {agency.location_country}</div>
                <span>•</span>
                <div className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />Joined {new Date(agency.created_at || Date.now()).getFullYear()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-72 shrink-0">
            <div className="bg-card border border-border rounded-xl p-5 space-y-4 sticky top-20">
              <div>
                <h3 className="font-bold text-foreground mb-2">About</h3>
                <p className="text-sm text-muted-foreground">{agency.description}</p>
              </div>
              <div className="border-t border-border pt-4 space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{agency.location_city}, {agency.location_country}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>{agency.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>{agency.email}</span>
                </div>
                {agency.website && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Globe className="w-4 h-4 text-primary" />
                    <a href={agency.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                      {agency.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}
              </div>
              <button className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors">
                Contact Agency
              </button>
            </div>
          </div>

          {/* Fleet */}
          <div className="flex-1">
            <h2 className="text-xl font-bold text-foreground mb-6">
              Available Vehicles ({fleet.length})
            </h2>

            {fleet.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {fleet.map(car => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-muted-foreground bg-secondary/20 rounded-xl">
                <p className="text-lg font-medium">No vehicles listed by this agency yet.</p>
                <p className="text-sm">Check back later for updates.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AgencyProfile;
