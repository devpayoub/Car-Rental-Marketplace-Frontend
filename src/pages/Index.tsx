import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  Star, Shield, Clock, Headphones, Wrench, Cog, Phone as PhoneIcon,
  ChevronRight, Play, Check, ArrowRight, MapPin, Users, Fuel, Gauge,
  Settings2, Award, Building2, Handshake, CalendarDays,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchForm from "@/components/SearchForm";
import CarCard from "@/components/CarCard";
import { Slider } from "@/components/ui/slider";
import { cars, vehicleTypes, testimonials, blogPosts, destinations, brands } from "@/lib/carData";

/* ─── Animated Counter ─── */
const Counter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

/* ─── Section wrapper ─── */
const Section = ({ children, className = "", id = "" }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`py-16 md:py-20 ${className}`}>
    <div className="container mx-auto px-4">{children}</div>
  </section>
);

const SectionTitle = ({ subtitle, title }: { subtitle: string; title: string }) => (
  <div className="text-center mb-12">
    <span className="text-primary text-sm font-semibold uppercase tracking-wider">{subtitle}</span>
    <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">{title}</h2>
  </div>
);

const Index = () => {
  const [loanPrice, setLoanPrice] = useState([30000]);
  const [loanRate, setLoanRate] = useState([5]);
  const [loanTerm, setLoanTerm] = useState([60]);
  const [loanDown, setLoanDown] = useState([5000]);

  const monthly = (() => {
    const p = loanPrice[0] - loanDown[0];
    const r = loanRate[0] / 100 / 12;
    const n = loanTerm[0];
    if (r === 0) return p / n;
    return (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  })();

  const topCars = cars.slice(0, 6);
  const featuredCars = cars.filter(c => c.featured);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* ── 1. Hero ── */}
      <section className="relative min-h-[500px] md:min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&h=900&fit=crop"
            alt="Luxury car dealership"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        </div>
        <div className="container mx-auto px-4 relative z-10 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-3">
              Rent the perfect <span className="text-primary">vehicle</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-4 md:mb-6 max-w-lg">
              Browse cars from top rental agencies. Short-term or long-term, find the ideal ride from our marketplace.
            </p>
            <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8">
              {[
                { icon: Shield, label: "Quality Guaranteed" },
                { icon: Award, label: "Premium Service" },
                { icon: Headphones, label: "24/7 Support" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon className="w-4 h-4 text-primary" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-4xl"
          >
            <SearchForm />
          </motion.div>
        </div>
      </section>

      {/* ── 2. Brands Carousel ── */}
      <section className="py-8 border-y border-border bg-secondary/50 overflow-hidden">
        <div className="flex animate-scroll-left" style={{ width: "max-content" }}>
          {[...brands, ...brands].map((brand, i) => (
            <div key={i} className="flex items-center justify-center px-8 md:px-12">
              <span className="text-lg font-bold text-muted-foreground/60 whitespace-nowrap">{brand}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. Most Searched Vehicles ── */}
      <Section>
        <SectionTitle subtitle="Explore Vehicles" title="Most Searched Vehicles" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topCars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/vehicles"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            View All Vehicles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>

      {/* ── 4. CTA Banner ── */}
      <section className="bg-primary/10 border-y border-primary/20">
        <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">For Agencies</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              List Your Fleet on Our Marketplace
            </h2>
            <p className="text-muted-foreground mb-6">
              Join our growing network of rental agencies. Reach more customers and manage your fleet effortlessly.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {["Verified Agency Badge", "Dashboard & Analytics", "Booking Management", "Marketplace Exposure"].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-primary" /> {item}
                </div>
              ))}
            </div>
            <Link to="/auth" className="inline-block mt-6 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              Register as Agency
            </Link>
          </div>
          <div className="flex-1">
            <img
              src="https://images.unsplash.com/photo-1549317661-bd32c8ce0b68?w=600&h=400&fit=crop"
              alt="Rental agency"
              className="rounded-xl w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── 5. Browse by Type ── */}
      <Section>
        <SectionTitle subtitle="Vehicle Types" title="Browse by Type" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {vehicleTypes.map(type => (
            <Link
              key={type.name}
              to="/vehicles"
              className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all group"
            >
              <span className="text-4xl mb-3 block">{type.icon}</span>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{type.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{type.count} Vehicles</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* ── 6. How It Works ── */}
      <Section className="bg-secondary/50">
        <SectionTitle subtitle="Simple Process" title="How It Works" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: MapPin, title: "Choose Location", desc: "Select your preferred pick-up and drop-off location" },
            { icon: Settings2, title: "Choose Vehicle", desc: "Browse our fleet and select your dream car" },
            { icon: Shield, title: "Verification", desc: "Quick identity verification for secure booking" },
            { icon: ArrowRight, title: "Begin Journey", desc: "Pick up your car and enjoy the ride" },
          ].map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              <span className="text-xs font-bold text-primary">Step {i + 1}</span>
              <h3 className="font-semibold text-foreground mt-1 mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 7. Car Loan Calculator ── */}
      <Section>
        <SectionTitle subtitle="Financial Tools" title="Car Loan Calculator" />
        <div className="max-w-3xl mx-auto bg-card border border-border rounded-xl p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Vehicle Price</span>
                  <span className="font-semibold text-foreground">${loanPrice[0].toLocaleString()}</span>
                </div>
                <Slider value={loanPrice} onValueChange={setLoanPrice} min={5000} max={200000} step={1000} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Interest Rate</span>
                  <span className="font-semibold text-foreground">{loanRate[0]}%</span>
                </div>
                <Slider value={loanRate} onValueChange={setLoanRate} min={0} max={20} step={0.5} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Loan Term (months)</span>
                  <span className="font-semibold text-foreground">{loanTerm[0]}</span>
                </div>
                <Slider value={loanTerm} onValueChange={setLoanTerm} min={12} max={84} step={6} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Down Payment</span>
                  <span className="font-semibold text-foreground">${loanDown[0].toLocaleString()}</span>
                </div>
                <Slider value={loanDown} onValueChange={setLoanDown} min={0} max={loanPrice[0]} step={500} />
              </div>
            </div>
            <div className="flex flex-col items-center justify-center bg-primary/5 rounded-xl p-6">
              <span className="text-sm text-muted-foreground mb-2">Estimated Monthly Payment</span>
              <span className="text-3xl md:text-5xl font-extrabold text-primary">${Math.round(monthly).toLocaleString()}</span>
              <span className="text-sm text-muted-foreground mt-2">per month</span>
              <button className="mt-6 bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors">
                Apply for Loan
              </button>
            </div>
          </div>
        </div>
      </Section>

      {/* ── 8. Stats ── */}
      <section className="bg-primary/5 border-y border-primary/10 py-12">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: 8485, suffix: "", label: "Branches", icon: Building2 },
            { value: 8289, suffix: "K", label: "Collaborations", icon: Handshake },
            { value: 8280, suffix: "+", label: "Years Experience", icon: CalendarDays },
            { value: 818688, suffix: "K", label: "Happy Customers", icon: Users },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <stat.icon className="w-8 h-8 text-primary mb-2" />
              <span className="text-2xl md:text-4xl font-extrabold text-foreground">
                <Counter target={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-sm text-muted-foreground mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── 9. Featured Listings ── */}
      <Section>
        <SectionTitle subtitle="Hand-Picked" title="Featured Listings" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </Section>

      {/* ── 10. Browse Agencies CTA ── */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 grid grid-cols-2 gap-3">
            <img src="https://images.unsplash.com/photo-1502877338535-766e1452684a?w=300&h=200&fit=crop" alt="" className="rounded-xl object-cover w-full h-40" />
            <img src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=300&h=200&fit=crop" alt="" className="rounded-xl object-cover w-full h-40" />
            <img src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=300&h=200&fit=crop" alt="" className="rounded-xl object-cover w-full h-40 col-span-2" />
          </div>
          <div className="flex-1">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Agencies</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Trusted Rental Agencies in One Place
            </h2>
            <p className="text-muted-foreground mb-6">
              Compare rates, read reviews, and book directly from verified rental agencies across the country.
            </p>
            <Link to="/agencies" className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              Browse Agencies
            </Link>
          </div>
        </div>
      </section>

      {/* ── 11. Destinations ── */}
      <Section className="bg-secondary/50">
        <SectionTitle subtitle="Our Locations" title="Popular Destinations" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map(dest => (
            <div key={dest.name} className="group relative rounded-xl overflow-hidden h-64">
              <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white font-bold text-lg">{dest.name}</h3>
                <p className="text-white/70 text-sm">{dest.listings} listings</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 12. Promo Banners ── */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-primary/10 rounded-xl p-8 flex flex-col justify-center border border-primary/20">
            <span className="text-primary text-sm font-semibold">Rent a Car</span>
            <h3 className="text-2xl font-bold text-foreground mt-2 mb-3">Premium Rentals Starting at $45/day</h3>
            <p className="text-muted-foreground text-sm mb-4">Wide selection of vehicles for every occasion.</p>
            <Link to="/vehicles" className="text-primary font-semibold inline-flex items-center gap-1 text-sm hover:underline">
              Browse Rentals <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="bg-secondary rounded-xl p-8 flex flex-col justify-center border border-border">
            <span className="text-primary text-sm font-semibold">For Agencies</span>
            <h3 className="text-2xl font-bold text-foreground mt-2 mb-3">List Your Fleet & Grow Your Business</h3>
            <p className="text-muted-foreground text-sm mb-4">Join our marketplace and reach thousands of renters.</p>
            <Link to="/auth" className="text-primary font-semibold inline-flex items-center gap-1 text-sm hover:underline">
              Register Agency <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* ── 13. Testimonials ── */}
      <Section className="bg-secondary/50">
        <SectionTitle subtitle="Customer Reviews" title="What Our Customers Say" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.id} className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm mb-4 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 14. Car Reviews ── */}
      <Section>
        <SectionTitle subtitle="Expert Reviews" title="Car Reviews & Videos" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "2024 Mercedes-AMG GT Full Review", duration: "12:34", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop", date: "Jan 20, 2025" },
            { title: "BMW M4 vs Audi RS5 — Which Is Better?", duration: "18:22", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop", date: "Jan 15, 2025" },
            { title: "Porsche 911 Turbo S Track Test", duration: "15:08", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop", date: "Jan 10, 2025" },
          ].map((video, i) => (
            <div key={i} className="group bg-card border border-border rounded-xl overflow-hidden cursor-pointer">
              <div className="relative overflow-hidden">
                <img src={video.image} alt={video.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                  <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 text-primary-foreground ml-1" />
                  </div>
                </div>
                <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">{video.duration}</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">{video.title}</h3>
                <span className="text-xs text-muted-foreground">{video.date}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 15. Blog ── */}
      <Section>
        <SectionTitle subtitle="Latest News" title="From Our Blog" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map(post => (
            <div key={post.id} className="bg-card border border-border rounded-xl overflow-hidden group">
              <div className="overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded">{post.tag}</span>
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                </div>
                <h3 className="font-bold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">By {post.author}</span>
                  <a href="#" className="text-primary font-semibold inline-flex items-center gap-1 hover:underline">
                    Read More <ChevronRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 15. App Download CTA ── */}
      <section className="bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto px-4 py-16 text-center">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Mobile App</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Carento App is Available
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            Download our app for a seamless car rental experience. Book, manage, and track your rentals on the go.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="bg-foreground text-background px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity">
              <Play className="w-5 h-5" /> Google Play
            </button>
            <button className="bg-foreground text-background px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              App Store
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
