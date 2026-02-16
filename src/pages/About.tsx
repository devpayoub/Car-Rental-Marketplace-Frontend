import { Link } from "react-router-dom";
import { Shield, Award, Users, Clock, Check, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const stats = [
  { value: "8,485", label: "Branches Worldwide" },
  { value: "15+", label: "Years Experience" },
  { value: "800+", label: "Premium Vehicles" },
  { value: "50K+", label: "Happy Customers" },
];

const team = [
  { name: "James Carter", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" },
  { name: "Sarah Mitchell", role: "Head of Operations", image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face" },
  { name: "David Kim", role: "Fleet Manager", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" },
  { name: "Emily Rodriguez", role: "Customer Relations", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face" },
];

const About = () => (
  <div className="min-h-screen bg-background">
    <Header />

    {/* Breadcrumb */}
    <div className="bg-secondary/50 border-b border-border">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">About Us</span>
        </div>
        <h1 className="text-3xl font-bold text-foreground">About Carento</h1>
      </div>
    </div>

    {/* Hero */}
    <section className="container mx-auto px-4 py-16">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Story</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Driving Excellence Since 2010
          </h2>
          <p className="text-muted-foreground mb-4">
            Carento was founded with a simple mission: to make premium car rental and purchasing accessible to everyone. What started as a small dealership has grown into a nationwide network of branches.
          </p>
          <p className="text-muted-foreground mb-6">
            We believe every journey deserves a great car. Our fleet ranges from practical daily drivers to exotic supercars, all maintained to the highest standards.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {["Certified Mechanics", "Genuine Parts", "24/7 Support", "Fair Pricing"].map(item => (
              <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                <Check className="w-4 h-4 text-primary" /> {item}
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop"
            alt="Car showroom"
            className="rounded-xl w-full object-cover"
          />
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="bg-primary/5 border-y border-primary/10 py-12">
      <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((s, i) => (
          <div key={i}>
            <span className="text-3xl md:text-4xl font-extrabold text-primary">{s.value}</span>
            <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Values */}
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">Our Core Values</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { icon: Shield, title: "Trust & Safety", desc: "Every vehicle undergoes rigorous inspection before rental" },
          { icon: Award, title: "Quality First", desc: "We maintain the highest standards across our entire fleet" },
          { icon: Users, title: "Customer Focus", desc: "Your satisfaction drives every decision we make" },
          { icon: Clock, title: "Always Available", desc: "24/7 customer support whenever you need us" },
        ].map((v, i) => (
          <div key={i} className="text-center bg-card border border-border rounded-xl p-6">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <v.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
            <p className="text-sm text-muted-foreground">{v.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Team */}
    <section className="bg-secondary/50 border-y border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">The People</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">Meet Our Team</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map(m => (
            <div key={m.name} className="text-center">
              <img src={m.image} alt={m.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-3" />
              <h4 className="font-semibold text-foreground">{m.name}</h4>
              <p className="text-sm text-muted-foreground">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default About;
