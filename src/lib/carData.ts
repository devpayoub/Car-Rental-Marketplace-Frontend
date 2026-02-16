// ─── Agency (Vendor) ───
export interface Agency {
  id: number;
  name: string;
  slug: string;
  logo: string;
  coverImage: string;
  description: string;
  location: string;
  city: string;
  phone: string;
  email: string;
  rating: number;
  reviewCount: number;
  totalCars: number;
  verified: boolean;
  joinedYear: number;
}

export const agencies: Agency[] = [
  {
    id: 1, name: "Elite Motors Rental", slug: "elite-motors",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=300&fit=crop",
    description: "Premium luxury and sports car rentals in New York. Over 10 years of experience providing top-tier vehicles and exceptional customer service.",
    location: "456 Madison Ave, New York, NY 10022", city: "New York",
    phone: "+1 (212) 555-0100", email: "info@elitemotors.com",
    rating: 4.9, reviewCount: 342, totalCars: 45, verified: true, joinedYear: 2014,
  },
  {
    id: 2, name: "Pacific Drive Rentals", slug: "pacific-drive",
    logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=300&fit=crop",
    description: "Serving the West Coast with a diverse fleet of economy to luxury vehicles. Competitive daily and weekly rates.",
    location: "789 Sunset Blvd, Los Angeles, CA 90028", city: "Los Angeles",
    phone: "+1 (310) 555-0200", email: "hello@pacificdrive.com",
    rating: 4.7, reviewCount: 218, totalCars: 62, verified: true, joinedYear: 2016,
  },
  {
    id: 3, name: "Sunshine Auto Rentals", slug: "sunshine-auto",
    logo: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=300&fit=crop",
    description: "Miami's top-rated car rental agency specializing in convertibles, sports cars, and luxury SUVs for the ultimate Florida experience.",
    location: "321 Ocean Drive, Miami, FL 33139", city: "Miami",
    phone: "+1 (305) 555-0300", email: "rent@sunshineauto.com",
    rating: 4.8, reviewCount: 156, totalCars: 38, verified: true, joinedYear: 2018,
  },
  {
    id: 4, name: "Lone Star Fleet", slug: "lone-star-fleet",
    logo: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=300&fit=crop",
    description: "Texas-based rental agency with a wide selection of trucks, SUVs, and family vehicles. Best rates in the Lone Star State.",
    location: "1200 Main St, Dallas, TX 75201", city: "Dallas",
    phone: "+1 (214) 555-0400", email: "info@lonestarfleet.com",
    rating: 4.5, reviewCount: 98, totalCars: 55, verified: false, joinedYear: 2020,
  },
  {
    id: 5, name: "Bay Area Wheels", slug: "bay-area-wheels",
    logo: "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=300&fit=crop",
    description: "Eco-friendly rentals in San Francisco. Specializing in electric and hybrid vehicles with free charging at all locations.",
    location: "550 Market St, San Francisco, CA 94105", city: "San Francisco",
    phone: "+1 (415) 555-0500", email: "drive@bayareawheels.com",
    rating: 4.6, reviewCount: 134, totalCars: 30, verified: true, joinedYear: 2019,
  },
  {
    id: 6, name: "Motor City Rentals", slug: "motor-city-rentals",
    logo: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&h=300&fit=crop",
    description: "Detroit's home-grown rental agency. American muscle cars, classic rides, and modern vehicles at unbeatable prices.",
    location: "888 Woodward Ave, Detroit, MI 48226", city: "Detroit",
    phone: "+1 (313) 555-0600", email: "rent@motorcityrentals.com",
    rating: 4.4, reviewCount: 87, totalCars: 40, verified: true, joinedYear: 2017,
  },
];

// ─── Car (Rental Vehicle) ───
export interface Car {
  id: number;
  name: string;
  brand: string;
  image: string;
  price: number;
  pricePerWeek?: number;
  priceType: "day" | "total";
  rating: number;
  reviews: number;
  location: string;
  mileage: string;
  transmission: "Automatic" | "Manual";
  fuelType: "Petrol" | "Diesel" | "Electric" | "Hybrid";
  seats: number;
  year: number;
  engine: string;
  type: string;
  featured?: boolean;
  isNew?: boolean;
  description?: string;
  features?: string[];
  images?: string[];
  agencyId: number;
}

export const cars: Car[] = [
  {
    id: 1, name: "Mercedes-Benz AMG GT", brand: "Mercedes", agencyId: 1,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
    price: 120, pricePerWeek: 720, priceType: "day", rating: 4.8, reviews: 128,
    location: "New York, USA", mileage: "12,000 mi", transmission: "Automatic",
    fuelType: "Petrol", seats: 2, year: 2024, engine: "4.0L V8 Twin-Turbo", type: "Sport Cars",
    featured: true,
    description: "Experience the thrill of driving a Mercedes-Benz AMG GT. This stunning sports car combines breathtaking performance with luxurious comfort.",
    features: ["Leather Seats", "Navigation System", "Bluetooth", "Backup Camera", "Heated Seats", "Sunroof", "Premium Sound", "Cruise Control"],
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop",
    ],
  },
  {
    id: 2, name: "BMW M4 Competition", brand: "BMW", agencyId: 2,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop",
    price: 95, pricePerWeek: 570, priceType: "day", rating: 4.7, reviews: 96,
    location: "Los Angeles, USA", mileage: "8,500 mi", transmission: "Automatic",
    fuelType: "Petrol", seats: 4, year: 2024, engine: "3.0L I6 Twin-Turbo", type: "Sport Cars",
    featured: true,
    description: "The BMW M4 Competition delivers an exhilarating driving experience with its powerful engine and precise handling.",
    features: ["M Sport Package", "Carbon Fiber Roof", "Head-Up Display", "Harman Kardon Audio", "Adaptive Suspension", "Lane Departure Warning"],
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&h=500&fit=crop",
    ],
  },
  {
    id: 3, name: "Audi RS7 Sportback", brand: "Audi", agencyId: 3,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop",
    price: 110, pricePerWeek: 660, priceType: "day", rating: 4.9, reviews: 142,
    location: "Miami, USA", mileage: "5,200 mi", transmission: "Automatic",
    fuelType: "Petrol", seats: 4, year: 2024, engine: "4.0L V8 TFSI", type: "Sedan",
    featured: true,
    description: "The Audi RS7 Sportback combines supercar performance with the practicality of a four-door body style.",
    features: ["Quattro AWD", "Matrix LED Headlights", "Bang & Olufsen Audio", "Panoramic Sunroof", "Adaptive Air Suspension"],
    images: ["https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop"],
  },
  {
    id: 4, name: "Porsche 911 Turbo S", brand: "Porsche", agencyId: 5,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
    price: 180, pricePerWeek: 1080, priceType: "day", rating: 5.0, reviews: 203,
    location: "San Francisco, USA", mileage: "3,100 mi", transmission: "Automatic",
    fuelType: "Petrol", seats: 2, year: 2024, engine: "3.8L Flat-6 Twin-Turbo", type: "Sport Cars",
    description: "The 911 Turbo S represents the pinnacle of Porsche engineering — raw power meets everyday usability.",
    features: ["Sport Chrono Package", "PCCB Brakes", "Sport Exhaust", "Burmester Audio", "Rear-Axle Steering"],
    images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=500&fit=crop"],
  },
  {
    id: 5, name: "Range Rover Sport", brand: "Land Rover", agencyId: 4,
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=600&h=400&fit=crop",
    price: 85, pricePerWeek: 500, priceType: "day", rating: 4.6, reviews: 87,
    location: "Dallas, USA", mileage: "18,000 mi", transmission: "Automatic",
    fuelType: "Diesel", seats: 5, year: 2023, engine: "3.0L I6 Diesel", type: "SUV",
    description: "The Range Rover Sport offers commanding presence with refined luxury and impressive off-road capability.",
    features: ["Terrain Response", "Meridian Audio", "Panoramic Roof", "Air Suspension", "360 Camera"],
    images: ["https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&h=500&fit=crop"],
  },
  {
    id: 6, name: "Tesla Model S Plaid", brand: "Tesla", agencyId: 5,
    image: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=600&h=400&fit=crop",
    price: 100, pricePerWeek: 600, priceType: "day", rating: 4.8, reviews: 176,
    location: "San Francisco, USA", mileage: "10,500 mi", transmission: "Automatic",
    fuelType: "Electric", seats: 5, year: 2024, engine: "Tri-Motor Electric", type: "Sedan",
    featured: true,
    description: "The fastest accelerating production car ever made. Zero to 60 in under 2 seconds with over 390 miles of range.",
    features: ["Autopilot", "Full Self-Driving", "17\" Touchscreen", "Premium Audio", "Glass Roof", "Wireless Charging"],
    images: ["https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800&h=500&fit=crop"],
  },
  {
    id: 7, name: "Toyota Camry Hybrid", brand: "Toyota", agencyId: 4,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&h=400&fit=crop",
    price: 45, pricePerWeek: 260, priceType: "day", rating: 4.5, reviews: 234,
    location: "Dallas, USA", mileage: "22,000 mi", transmission: "Automatic",
    fuelType: "Hybrid", seats: 5, year: 2023, engine: "2.5L Hybrid", type: "Sedan",
    description: "Reliable, fuel-efficient, and comfortable. The Camry Hybrid is perfect for daily commuting and road trips.",
    features: ["Toyota Safety Sense", "Apple CarPlay", "Android Auto", "Adaptive Cruise Control", "Blind Spot Monitor"],
    images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=500&fit=crop"],
  },
  {
    id: 8, name: "Ford Mustang GT", brand: "Ford", agencyId: 6,
    image: "https://images.unsplash.com/photo-1584345604476-8ec5f82d661f?w=600&h=400&fit=crop",
    price: 75, pricePerWeek: 450, priceType: "day", rating: 4.6, reviews: 156,
    location: "Detroit, USA", mileage: "14,000 mi", transmission: "Manual",
    fuelType: "Petrol", seats: 4, year: 2024, engine: "5.0L V8", type: "Coupe",
    description: "An American icon. The Mustang GT delivers raw V8 power with modern technology and aggressive styling.",
    features: ["Performance Package", "MagneRide Suspension", "Recaro Seats", "B&O Audio", "Digital Instrument Cluster"],
    images: ["https://images.unsplash.com/photo-1584345604476-8ec5f82d661f?w=800&h=500&fit=crop"],
  },
  {
    id: 9, name: "Chevrolet Tahoe", brand: "Chevrolet", agencyId: 4,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop",
    price: 70, pricePerWeek: 420, priceType: "day", rating: 4.4, reviews: 98,
    location: "Dallas, USA", mileage: "25,000 mi", transmission: "Automatic",
    fuelType: "Petrol", seats: 7, year: 2023, engine: "5.3L V8", type: "SUV",
    description: "Spacious, powerful, and capable. The Tahoe is the ultimate family SUV with room for everyone and everything.",
    features: ["Third Row Seating", "Bose Audio", "Rear Entertainment", "Towing Package", "4WD"],
    images: ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=500&fit=crop"],
  },
  {
    id: 10, name: "Honda Civic Type R", brand: "Honda", agencyId: 2,
    image: "https://images.unsplash.com/photo-1679420437432-1a3c6e447c63?w=600&h=400&fit=crop",
    price: 55, pricePerWeek: 330, priceType: "day", rating: 4.7, reviews: 112,
    location: "Los Angeles, USA", mileage: "6,800 mi", transmission: "Manual",
    fuelType: "Petrol", seats: 4, year: 2024, engine: "2.0L Turbo VTEC", type: "Hatchback",
    description: "The ultimate hot hatch. The Civic Type R delivers track-ready performance with daily drivability.",
    features: ["Brembo Brakes", "Limited-Slip Differential", "Adaptive Dampers", "Honda Sensing", "Wireless CarPlay"],
    images: ["https://images.unsplash.com/photo-1679420437432-1a3c6e447c63?w=800&h=500&fit=crop"],
  },
  {
    id: 11, name: "Lamborghini Huracán", brand: "Lamborghini", agencyId: 3,
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop",
    price: 350, pricePerWeek: 2100, priceType: "day", rating: 5.0, reviews: 67,
    location: "Miami, USA", mileage: "2,100 mi", transmission: "Automatic",
    fuelType: "Petrol", seats: 2, year: 2024, engine: "5.2L V10", type: "Sport Cars",
    description: "Pure Italian supercar excellence. The Huracán delivers a visceral driving experience unlike any other.",
    features: ["Carbon Ceramic Brakes", "Lifting System", "Sport Exhaust", "Alcantara Interior", "Drive Mode Selector"],
    images: ["https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=500&fit=crop"],
  },
  {
    id: 12, name: "Volkswagen Golf GTI", brand: "Volkswagen", agencyId: 6,
    image: "https://images.unsplash.com/photo-1471479917193-f00955256257?w=600&h=400&fit=crop",
    price: 50, pricePerWeek: 300, priceType: "day", rating: 4.5, reviews: 189,
    location: "Detroit, USA", mileage: "15,500 mi", transmission: "Automatic",
    fuelType: "Petrol", seats: 5, year: 2023, engine: "2.0L TSI", type: "Hatchback",
    description: "The benchmark for hot hatches. Practical, fun, and refined in equal measure.",
    features: ["Digital Cockpit", "Harman Kardon Audio", "Adaptive Cruise", "DCC Suspension", "Keyless Entry"],
    images: ["https://images.unsplash.com/photo-1471479917193-f00955256257?w=800&h=500&fit=crop"],
  },
];

export const brands = [
  "Mercedes", "BMW", "Audi", "Porsche", "Land Rover", "Tesla",
  "Toyota", "Honda", "Ford", "Chevrolet", "Lamborghini", "Volkswagen",
];

export const vehicleTypes = [
  { name: "SUV", count: 24, icon: "🚙" },
  { name: "Hatchback", count: 18, icon: "🚗" },
  { name: "Sedan", count: 32, icon: "🚘" },
  { name: "Crossover", count: 15, icon: "🚐" },
  { name: "Minivan", count: 8, icon: "🚌" },
  { name: "Coupe", count: 21, icon: "🏎️" },
  { name: "Sport Cars", count: 16, icon: "🏁" },
  { name: "Pickup Truck", count: 12, icon: "🛻" },
];

export const testimonials = [
  {
    id: 1, name: "James Wilson", location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    rating: 5, text: "Amazing rental experience! The car was in perfect condition and the booking process was seamless. Will definitely use Carento again.",
  },
  {
    id: 2, name: "Sarah Johnson", location: "Los Angeles, USA",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    rating: 5, text: "Best car rental marketplace I've ever used. So many agencies to choose from and the prices are very competitive.",
  },
  {
    id: 3, name: "Michael Chen", location: "San Francisco, USA",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    rating: 4, text: "Great selection of luxury vehicles from top agencies. I rented a Porsche 911 for a weekend getaway and it was absolutely perfect.",
  },
];

export const blogPosts = [
  { id: 1, title: "The Future of Electric Vehicles: What to Expect in 2025", image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop", tag: "Electric", date: "Jan 15, 2025", author: "John Smith" },
  { id: 2, title: "Top 10 Road Trip Destinations for Car Enthusiasts", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop", tag: "Travel", date: "Jan 10, 2025", author: "Emily Davis" },
  { id: 3, title: "How to Choose the Right Rental Car for Your Trip", image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop", tag: "Guide", date: "Jan 5, 2025", author: "Mike Brown" },
];

export const destinations = [
  { name: "Venice", image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=400&h=300&fit=crop", listings: 45 },
  { name: "New York", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop", listings: 128 },
  { name: "Amsterdam", image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=400&h=300&fit=crop", listings: 67 },
  { name: "Budapest", image: "https://images.unsplash.com/photo-1541343672885-9be56236c868?w=400&h=300&fit=crop", listings: 34 },
];

// Helper to get agency by id
export const getAgency = (agencyId: number) => agencies.find(a => a.id === agencyId);
