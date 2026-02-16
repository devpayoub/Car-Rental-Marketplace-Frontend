import { Link } from "react-router-dom";
import { Gauge, Settings2, Fuel, Users } from "lucide-react";
import { Car } from "../api/types";

interface CarCardProps {
  car: Car;
}

const CarCard = ({ car }: CarCardProps) => {
  // Handle varying image structures
  const image = car.primary_image || (car.images && car.images.length > 0 ? car.images[0].image : null);

  return (
    <div className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
      <div className="relative h-48 overflow-hidden bg-secondary">
        {image ? (
          <img
            src={image}
            alt={car.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            No Image
          </div>
        )}
        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold shadow-sm border border-border">
          {car.category}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-0.5">{car.brand}</p>
            <h3 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors line-clamp-1">{car.title}</h3>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-muted-foreground my-3">
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5" />
            <span>{car.mileage ? `${car.mileage} km` : 'N/A'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Settings2 className="w-3.5 h-3.5" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="w-3.5 h-3.5" />
            <span>{car.fuel_type}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            <span>{car.seats ? `${car.seats} Seats` : 'N/A'}</span>
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-border flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">Daily Rate</span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-foreground">${car.price_per_day}</span>
            </div>
          </div>
          <Link to={`/vehicles/${car.id}`}>
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold group-hover:bg-primary/90 transition-colors">
              Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
