import { Link } from "react-router-dom";
import { ChevronRight, MapPin, Phone, Clock, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const dealers = [
  { name: "Carento Manhattan", address: "456 5th Avenue, New York, NY 10018", phone: "+1 (212) 555-0101", hours: "Mon-Sat: 9AM-8PM", rating: 4.9, reviews: 234, image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=300&fit=crop" },
  { name: "Carento Beverly Hills", address: "9876 Wilshire Blvd, Beverly Hills, CA 90210", phone: "+1 (310) 555-0202", hours: "Mon-Sat: 9AM-9PM", rating: 4.8, reviews: 189, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=300&fit=crop" },
  { name: "Carento Miami Beach", address: "1234 Ocean Drive, Miami Beach, FL 33139", phone: "+1 (305) 555-0303", hours: "Mon-Sun: 8AM-10PM", rating: 4.7, reviews: 156, image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&h=300&fit=crop" },
  { name: "Carento Chicago Loop", address: "200 N Michigan Ave, Chicago, IL 60601", phone: "+1 (312) 555-0404", hours: "Mon-Sat: 9AM-7PM", rating: 4.6, reviews: 98, image: "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=600&h=300&fit=crop" },
  { name: "Carento San Francisco", address: "101 Market St, San Francisco, CA 94105", phone: "+1 (415) 555-0505", hours: "Mon-Sat: 9AM-8PM", rating: 4.9, reviews: 211, image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&h=300&fit=crop" },
  { name: "Carento Houston", address: "800 Main St, Houston, TX 77002", phone: "+1 (713) 555-0606", hours: "Mon-Sun: 8AM-9PM", rating: 4.5, reviews: 87, image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=300&fit=crop" },
];

const Dealers = () => (
  <div className="min-h-screen bg-background">
    <Header />

    <div className="bg-secondary/50 border-b border-border">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">Dealers</span>
        </div>
        <h1 className="text-3xl font-bold text-foreground">Our Dealerships</h1>
        <p className="text-muted-foreground mt-1">Find a Carento location near you</p>
      </div>
    </div>

    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dealers.map(d => (
          <div key={d.name} className="bg-card border border-border rounded-xl overflow-hidden group hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
            <img src={d.image} alt={d.name} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-bold text-foreground">{d.name}</h3>
                <div className="flex items-center gap-1 ml-auto">
                  <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                  <span className="text-sm font-medium text-foreground">{d.rating}</span>
                  <span className="text-xs text-muted-foreground">({d.reviews})</span>
                </div>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2"><MapPin className="w-4 h-4 shrink-0 mt-0.5" /> {d.address}</div>
                <div className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0" /> {d.phone}</div>
                <div className="flex items-center gap-2"><Clock className="w-4 h-4 shrink-0" /> {d.hours}</div>
              </div>
              <button className="mt-4 w-full bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors">
                Get Directions
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>

    <Footer />
  </div>
);

export default Dealers;
