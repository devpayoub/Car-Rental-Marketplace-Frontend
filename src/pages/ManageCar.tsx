
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";
import { ArrowLeft, Loader2, Plus, Trash2, Image as ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { carService } from "@/api/cars/cars.api";
import { CreateCarRequest, Car } from "@/api/types";
import CarCard from "@/components/CarCard";

const ManageCar = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(!!id);

    const { register, control, handleSubmit, setValue, watch, formState: { errors } } = useForm<CreateCarRequest>({
        defaultValues: {
            available: true,
            category: "SEDAN",
            transmission: "AUTOMATIC",
            fuel_type: "PETROL",
            images_upload: [],
            price_per_day: 0,
            price_per_week: 0,
            price_per_month: 0,
            year: new Date().getFullYear(),
        }
    });

    // State for managing images (both existing and new)
    interface ImageItem {
        id?: number;
        preview: string;
        file?: File;
        isPrimary?: boolean;
    }
    const [imageItems, setImageItems] = useState<ImageItem[]>([]);

    // Watch all fields for preview
    const watchedValues = watch();

    const isEditMode = !!id;

    useEffect(() => {
        if (id) {
            const fetchCar = async () => {
                try {
                    const response = await carService.getCar(Number(id));
                    const car = response.data;
                    // Populate form
                    setValue("title", car.title);
                    setValue("brand", car.brand);
                    setValue("model", car.model);
                    setValue("year", car.year);
                    setValue("category", car.category);
                    setValue("transmission", car.transmission);
                    setValue("fuel_type", car.fuel_type);
                    setValue("price_per_day", Number(car.price_per_day));
                    setValue("price_per_week", car.price_per_week ? Number(car.price_per_week) : 0);
                    setValue("price_per_month", car.price_per_month ? Number(car.price_per_month) : 0);
                    setValue("location_city", car.location_city);
                    setValue("location_country", car.location_country);
                    setValue("description", car.description || "");
                    setValue("mileage", car.mileage);
                    setValue("seats", car.seats);
                    setValue("doors", car.doors);
                    setValue("license_plate", car.license_plate);
                    setValue("color", car.color);
                    setValue("engine_power", car.engine_power);
                    setValue("security_deposit", car.security_deposit ? Number(car.security_deposit) : undefined);
                    setValue("available", car.available);

                    // Populate images
                    if (car.images && car.images.length > 0) {
                        setImageItems(car.images.map(img => ({
                            id: img.id,
                            preview: img.image,
                            isPrimary: img.is_primary
                        })));
                    } else if (car.primary_image) {
                        setImageItems([{ preview: car.primary_image, isPrimary: true }]);
                    }

                } catch (error) {
                    console.error("Failed to fetch car:", error);
                    toast({ variant: "destructive", title: "Error", description: "Failed to load vehicle data." });
                } finally {
                    setInitialLoading(false);
                }
            };
            fetchCar();
        }
    }, [id, setValue, toast]);

    // Construct preview object
    const previewCar: Car = {
        id: 0, // Mock ID
        agency: 0,
        title: watchedValues.title || "Vehicle Title",
        brand: watchedValues.brand || "Brand",
        model: watchedValues.model || "Model",
        year: watchedValues.year || 2024,
        category: watchedValues.category || "SEDAN",
        transmission: watchedValues.transmission || "AUTOMATIC",
        fuel_type: watchedValues.fuel_type || "PETROL",
        price_per_day: watchedValues.price_per_day || 0,
        location_city: watchedValues.location_city || "City",
        location_country: watchedValues.location_country || "Country",
        available: watchedValues.available ?? true,
        mileage: watchedValues.mileage,
        seats: watchedValues.seats,
        images: imageItems.map((item, idx) => ({ id: item.id || idx, image: item.preview, is_primary: idx === 0, created_at: new Date().toISOString() })),
        primary_image: imageItems.length > 0 ? imageItems[0].preview : undefined,
        ...watchedValues,
    } as Car;

    const handleRemoveImage = (index: number) => {
        setImageItems(prev => prev.filter((_, i) => i !== index));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (imageItems.length + files.length > 8) {
            toast({
                variant: "destructive",
                title: "Limit exceeded",
                description: "You can only upload a maximum of 8 images."
            });
            return;
        }

        const newItems: ImageItem[] = files.map(file => ({
            preview: URL.createObjectURL(file), // Create object URL for preview
            file: file
        }));

        setImageItems(prev => [...prev, ...newItems]);

        // Reset input
        e.target.value = '';
    };

    const onSubmit = async (data: CreateCarRequest) => {
        setLoading(true);
        try {
            const formData = new FormData();

            // Append simple fields
            formData.append('title', data.title);
            formData.append('brand', data.brand);
            formData.append('model', data.model);
            formData.append('year', String(data.year)); // Convert to string for FormData
            formData.append('category', data.category);
            formData.append('transmission', data.transmission);
            formData.append('fuel_type', data.fuel_type);
            formData.append('location_city', data.location_city);
            formData.append('location_country', data.location_country);
            formData.append('price_per_day', String(data.price_per_day));
            if (data.price_per_week) formData.append('price_per_week', String(data.price_per_week));
            if (data.price_per_month) formData.append('price_per_month', String(data.price_per_month));
            if (data.security_deposit) formData.append('security_deposit', String(data.security_deposit));
            if (data.mileage) formData.append('mileage', String(data.mileage));
            if (data.seats) formData.append('seats', String(data.seats));
            if (data.doors) formData.append('doors', String(data.doors));
            if (data.engine_power) formData.append('engine_power', data.engine_power);
            if (data.color) formData.append('color', data.color);
            if (data.license_plate) formData.append('license_plate', data.license_plate);
            if (data.description) formData.append('description', data.description);
            formData.append('available', String(data.available));

            // Append images
            // Backend expects 'images_upload' for new files
            imageItems.forEach((item) => {
                if (item.file) {
                    formData.append('images_upload', item.file);
                }
            });

            if (isEditMode) {
                // For update, we might need to handle existing images vs new images differently
                // But generally sending 'images_upload' appends new images.
                // NOTE: Deleting existing images is not handled here yet as it likely requires a separate API call or field.
                await carService.updateCar(Number(id), formData as any);
                toast({ title: "Success", description: "Vehicle updated successfully." });
            } else {
                await carService.createCar(formData as any);
                toast({ title: "Success", description: "Vehicle created successfully." });
            }
            navigate("/agencies/dashboard");
        } catch (error: any) {
            console.error("Failed to save car:", error);
            if (error.response?.data) {
                console.error("Validation errors:", error.response.data);
                toast({
                    variant: "destructive",
                    title: "Validation Error",
                    description: typeof error.response.data === 'string'
                        ? error.response.data
                        : "Please check your input fields."
                });
            } else {
                toast({ variant: "destructive", title: "Error", description: "Failed to save vehicle." });
            }
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <div className="container mx-auto px-4 py-8">
                <div className="flex items-center gap-4 mb-8">
                    <Link to="/agencies/dashboard">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="w-4 h-4" />
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold">{isEditMode ? "Edit Vehicle" : "Add New Vehicle"}</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {/* Form Section */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                {/* Basic Info */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold border-b border-border pb-2">Basic Information</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="title">Title / Name *</Label>
                                            <Input id="title" {...register("title", { required: "Title is required" })} placeholder="e.g. Toyota Camry 2023" />
                                            {errors.title && <p className="text-destructive text-xs">{errors.title.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="brand">Brand *</Label>
                                            <Input id="brand" {...register("brand", { required: "Brand is required" })} placeholder="e.g. Toyota" />
                                            {errors.brand && <p className="text-destructive text-xs">{errors.brand.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="model">Model *</Label>
                                            <Input id="model" {...register("model", { required: "Model is required" })} placeholder="e.g. Camry" />
                                            {errors.model && <p className="text-destructive text-xs">{errors.model.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="year">Year *</Label>
                                            <Input id="year" type="number" {...register("year", { required: "Year is required", min: 1900, max: 2030 })} placeholder="2023" />
                                            {errors.year && <p className="text-destructive text-xs">{errors.year.message}</p>}
                                        </div>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold border-b border-border pb-2">Vehicle Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="category">Category *</Label>
                                            <select
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                {...register("category", { required: true })}
                                            >
                                                <option value="SEDAN">Sedan</option>
                                                <option value="SUV">SUV</option>
                                                <option value="HATCHBACK">Hatchback</option>
                                                <option value="COUPE">Coupe</option>
                                                <option value="CONVERTIBLE">Convertible</option>
                                                <option value="VAN">Van</option>
                                                <option value="TRUCK">Truck</option>
                                                <option value="LUXURY">Luxury</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="transmission">Transmission *</Label>
                                            <select
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                {...register("transmission", { required: true })}
                                            >
                                                <option value="AUTOMATIC">Automatic</option>
                                                <option value="MANUAL">Manual</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="fuel_type">Fuel Type *</Label>
                                            <select
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                {...register("fuel_type", { required: true })}
                                            >
                                                <option value="PETROL">Petrol</option>
                                                <option value="DIESEL">Diesel</option>
                                                <option value="ELECTRIC">Electric</option>
                                                <option value="HYBRID">Hybrid</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="mileage">Mileage (km)</Label>
                                            <Input id="mileage" type="number" {...register("mileage")} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="seats">Seats</Label>
                                            <Input id="seats" type="number" {...register("seats")} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="doors">Doors</Label>
                                            <Input id="doors" type="number" {...register("doors")} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="engine_power">Engine</Label>
                                            <Input id="engine_power" {...register("engine_power")} placeholder="e.g. 2.0L" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="color">Color</Label>
                                            <Input id="color" {...register("color")} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="license_plate">License Plate</Label>
                                            <Input id="license_plate" {...register("license_plate")} />
                                        </div>
                                    </div>
                                </div>

                                {/* Images */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold border-b border-border pb-2">Vehicle Images</h3>
                                    <div className="space-y-4">
                                        <div className="flex flex-col gap-4">
                                            <div className="flex items-center gap-4">
                                                <Button
                                                    type="button"
                                                    variant="secondary"
                                                    onClick={() => document.getElementById('image-upload')?.click()}
                                                    disabled={imageItems.length >= 8}
                                                >
                                                    <ImageIcon className="w-4 h-4 mr-2" />
                                                    Upload Images
                                                </Button>
                                                <span className="text-xs text-muted-foreground">
                                                    {imageItems.length} / 8 images selected
                                                </span>
                                                <input
                                                    id="image-upload"
                                                    type="file"
                                                    accept="image/*"
                                                    multiple
                                                    className="hidden"
                                                    onChange={handleImageUpload}
                                                />
                                            </div>

                                            {imageItems.length > 0 && (
                                                <div className="grid grid-cols-3 gap-4">
                                                    {imageItems.map((item, idx) => (
                                                        <div key={idx} className="relative group rounded-lg overflow-hidden border border-border bg-secondary aspect-video">
                                                            <img src={item.preview} alt={`Vehicle ${idx + 1}`} className="w-full h-full object-cover" />
                                                            <Button
                                                                type="button"
                                                                variant="destructive"
                                                                size="icon"
                                                                className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                                                onClick={() => handleRemoveImage(idx)}
                                                            >
                                                                <Trash2 className="w-3 h-3" />
                                                            </Button>
                                                            {idx === 0 && (
                                                                <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded-full">Primary</span>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                            {imageItems.length === 0 && (
                                                <div className="text-center p-8 border-2 border-dashed border-border rounded-xl text-muted-foreground">
                                                    <ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                                    <p className="text-sm">No images selected. Upload up to 8 images.</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Location & Pricing */}
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold border-b border-border pb-2">Location & Pricing</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="location_city">City *</Label>
                                            <Input id="location_city" {...register("location_city", { required: "City is required" })} />
                                            {errors.location_city && <p className="text-destructive text-xs">{errors.location_city.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="location_country">Country *</Label>
                                            <Input id="location_country" {...register("location_country", { required: "Country is required" })} />
                                            {errors.location_country && <p className="text-destructive text-xs">{errors.location_country.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="price_per_day">Price per Day ($) *</Label>
                                            <Input id="price_per_day" type="number" step="0.01" {...register("price_per_day", { required: "Price is required", min: 0 })} />
                                            {errors.price_per_day && <p className="text-destructive text-xs">{errors.price_per_day.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="price_per_week">Price per Week ($) *</Label>
                                            <Input id="price_per_week" type="number" step="0.01" {...register("price_per_week", { required: "Weekly price is required", min: 0 })} />
                                            {errors.price_per_week && <p className="text-destructive text-xs">{errors.price_per_week.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="price_per_month">Price per Month ($) *</Label>
                                            <Input id="price_per_month" type="number" step="0.01" {...register("price_per_month", { required: "Monthly price is required", min: 0 })} />
                                            {errors.price_per_month && <p className="text-destructive text-xs">{errors.price_per_month.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="security_deposit">Security Deposit ($)</Label>
                                            <Input id="security_deposit" type="number" step="0.01" {...register("security_deposit")} />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea id="description" {...register("description")} rows={4} />
                                </div>

                                <div className="flex items-center space-x-2 bg-secondary/30 p-4 rounded-lg">
                                    <Switch
                                        id="available"
                                        checked={watch("available")}
                                        onCheckedChange={(checked) => setValue("available", checked)}
                                    />
                                    <Label htmlFor="available" className="cursor-pointer">Available for booking immediately</Label>
                                </div>

                                <div className="pt-4">
                                    <Button type="submit" className="w-full md:w-auto md:px-8" disabled={loading} size="lg">
                                        {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                                        {isEditMode ? "Update Vehicle" : "Create Vehicle"}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Preview Section */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-4">
                            <h3 className="text-lg font-semibold text-muted-foreground uppercase tracking-wider text-xs">Live Preview</h3>
                            <div className="pointer-events-none opacity-90 scale-100 origin-top-left">
                                <CarCard car={previewCar} />
                            </div>
                            <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900 rounded-lg p-4 text-xs text-muted-foreground">
                                <p>This is how your vehicle will appear in search results and on your agency profile.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ManageCar;
