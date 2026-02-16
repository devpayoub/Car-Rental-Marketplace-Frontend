import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Star, MapPin, Car, BadgeCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { agencyService } from "@/api/agency/agency.api";
import { Agency } from "@/api/types";
import { useToast } from "@/hooks/use-toast";

const Agencies = () => {
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchAgencies = async () => {
      try {
        const response = await agencyService.getAllAgencies();
        setAgencies(response.data);
      } catch (error) {
        console.error("Failed to fetch agencies:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load agencies. Please try again later.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAgencies();
  }, [toast]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-secondary/50 border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground">Agencies</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Rental Agencies</h1>
          <p className="text-muted-foreground mt-1">Browse trusted car rental agencies on our marketplace</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-secondary/50 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : agencies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agencies.map(agency => (
              <Link
                key={agency.id}
                to={`/agencies/${agency.id}`}
                className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="h-36 overflow-hidden bg-secondary flex items-center justify-center">
                  {agency.logo ? (
                    <img
                      src={agency.logo}
                      alt={agency.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <Car className="w-12 h-12 text-muted-foreground opacity-50" />
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 rounded-lg border border-border -mt-8 bg-card flex items-center justify-center overflow-hidden">
                      {agency.logo ? <img src={agency.logo} alt="" className="w-full h-full object-cover" /> : <div className="text-xs font-bold">{agency.name.substring(0, 2)}</div>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors truncate">{agency.name}</h3>
                        {agency.status === 'APPROVED' && <BadgeCheck className="w-4 h-4 text-primary shrink-0" />}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{agency.location_city}, {agency.location_country}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{agency.description}</p>

                  <div className="flex items-center justify-between text-sm border-t border-border pt-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-primary text-primary" />
                      <span className="font-medium text-foreground">5.0</span>
                      {/* Placeholder rating since API doesn't allow reviews yet */}
                      <span className="text-muted-foreground">(New)</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-lg font-semibold text-foreground">No agencies found</h3>
            <p className="text-muted-foreground">Check back later for new listings.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Agencies;
