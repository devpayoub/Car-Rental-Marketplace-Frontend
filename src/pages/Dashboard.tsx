import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    User, Calendar, Plus, LogOut, Mail, Shield, Clock, Car as CarIcon
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { bookingService } from "@/api/bookings/bookings.api";
import { userService } from "@/api/user/user.api";
import { carService } from "@/api/cars/cars.api";
import { Booking, Car } from "@/api/types";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";

const Dashboard = () => {
    const { user, isAuthenticated, logout, isLoading: authLoading, refreshProfile } = useAuth();
    const { toast } = useToast();
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState("Profile");
    const [loading, setLoading] = useState(true);
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [cars, setCars] = useState<Car[]>([]);
    const [agencyId, setAgencyId] = useState<number | null>(null);

    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            navigate("/auth");
            return;
        }

        const fetchData = async () => {
            setLoading(true);
            try {
                // Fetch Bookings
                const bookingsRes = await bookingService.getAllBookings();
                setBookings(bookingsRes.data);

                // Fetch Cars if Agency
                if (user?.role === "AGENCY") {
                    const { agencyService } = await import("@/api/agency/agency.api");
                    console.log("Fetching agency info for user ID:", user.id, "email:", user.email);
                    try {
                        const myAgencyRes = await agencyService.getMyAgency();
                        const myAgency = myAgencyRes.data;
                        console.log("My Agency (/me):", myAgency);

                        if (myAgency) {
                            setAgencyId(myAgency.id);
                            const carsRes = await carService.getAllCars({ agency: myAgency.id });
                            console.log("Agency Cars Result:", carsRes.data);
                            setCars(carsRes.data);
                        } else {
                            throw new Error("No agency returned from /me");
                        }
                    } catch (err) {
                        console.error("Failed to fetch my agency via /me, trying fallback...", err);
                        // Fallback: try search by user ID or email using loose equality
                        const allAgenciesRes = await agencyService.getAllAgencies();
                        console.log("All Agencies for fallback search:", allAgenciesRes.data);
                        const fallbackAgency = allAgenciesRes.data.find(a =>
                            (a.user == user.id) ||
                            (a.email === user.email) ||
                            (a.user_email === user.email)
                        );

                        if (fallbackAgency) {
                            console.log("Found fallback agency:", fallbackAgency);
                            setAgencyId(fallbackAgency.id);
                            const carsRes = await carService.getAllCars({ agency: fallbackAgency.id });
                            setCars(carsRes.data);
                        } else {
                            console.warn("No agency found even with fallback search.");
                        }
                    }
                }
            } catch (error) {
                console.error("Dashboard data fetch failed:", error);
            } finally {
                setLoading(false);
            }
        };

        if (isAuthenticated && user) {
            fetchData();
        }
    }, [isAuthenticated, authLoading, user, navigate]);

    if (authLoading || (loading && isAuthenticated)) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    const sidebarItems = [
        { name: "Profile", icon: User },
        { name: "Bookings", icon: Calendar },
    ];

    if (user?.role === "AGENCY") {
        sidebarItems.push({ name: "Vehicles", icon: CarIcon });
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-gray-400 font-sans flex flex-col">
            <Header />

            <div className="flex flex-1 overflow-hidden">
                {/* Simplified Sidebar */}
                <aside className="w-64 bg-[#0a0a0a] border-r border-[#1a1a1a] hidden md:flex flex-col p-6">
                    <div className="mb-10">
                        <h2 className="text-white text-lg font-bold">Dashboard</h2>
                        <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{user?.role} ACCOUNT</p>
                    </div>

                    <nav className="space-y-2 flex-1">
                        {sidebarItems.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => {
                                    setActiveTab(item.name);
                                    if (item.name === "Vehicles" && agencyId) {
                                        // Refresh cars when clicking the tab
                                        carService.getAllCars({ agency: agencyId }).then(res => setCars(res.data));
                                    }
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${activeTab === item.name
                                    ? "bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20"
                                    : "hover:bg-[#1a1a1a] hover:text-white"
                                    }`}
                            >
                                <item.icon className="w-4 h-4" />
                                {item.name}
                            </button>
                        ))}
                    </nav>

                    <div className="pt-6 border-t border-[#1a1a1a]">
                        <button
                            onClick={logout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-500 hover:bg-red-500/10 transition-all"
                        >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                        </button>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-[#0d0d0d]">
                    <div className="max-w-4xl">

                        {activeTab === "Profile" && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div>
                                    <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
                                    <p className="text-gray-500">Manage your personal information and account settings.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="bg-[#111111] border border-[#1a1a1a] p-8 rounded-3xl">
                                        <div className="flex items-center gap-6 mb-8 pb-8 border-b border-[#1a1a1a]">
                                            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20 relative group">
                                                <User className="w-10 h-10 text-primary" />
                                                <div className="absolute inset-0 bg-primary/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                                                    <Plus className="w-6 h-6 text-white" />
                                                </div>
                                            </div>
                                            <div>
                                                <h3 className="text-white font-black text-2xl tracking-tight">{user?.name}</h3>
                                                <p className="text-primary text-xs font-black uppercase tracking-widest mt-1 bg-primary/10 px-2 py-0.5 rounded-md inline-block">
                                                    {user?.role} ACCOUNT
                                                </p>
                                            </div>
                                        </div>

                                        <form className="space-y-5" onSubmit={async (e) => {
                                            e.preventDefault();
                                            const formData = new FormData(e.currentTarget);
                                            try {
                                                await userService.updateProfile({
                                                    name: formData.get('name') as string,
                                                    phone: formData.get('phone') as string,
                                                });
                                                toast({ title: "Profile Updated", description: "Your profile has been successfully updated." });
                                                refreshProfile();
                                            } catch (err) {
                                                toast({ variant: "destructive", title: "Update Failed", description: "Could not update profile information." });
                                            }
                                        }}>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-1">Full Name</label>
                                                <input
                                                    name="name"
                                                    defaultValue={user?.name}
                                                    className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all font-medium"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-1">Email Address</label>
                                                <input
                                                    disabled
                                                    value={user?.email}
                                                    className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-4 py-3 text-sm text-gray-500 cursor-not-allowed font-medium opacity-60"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-1">Phone Number</label>
                                                <input
                                                    name="phone"
                                                    placeholder="+216 55 555 555"
                                                    defaultValue={user?.phone}
                                                    className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all font-medium"
                                                />
                                            </div>
                                            <Button type="submit" className="w-full mt-4 bg-primary text-primary-foreground font-bold rounded-xl h-12 hover:scale-[1.02] active:scale-[0.98] transition-all">
                                                Save Information
                                            </Button>
                                        </form>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="bg-[#111111] border border-[#1a1a1a] p-8 rounded-3xl">
                                            <div className="flex items-center gap-3 mb-6">
                                                <Shield className="w-5 h-5 text-gray-500" />
                                                <h3 className="text-white font-bold">Change Password</h3>
                                            </div>
                                            <form className="space-y-4" onSubmit={async (e) => {
                                                e.preventDefault();
                                                const formData = new FormData(e.currentTarget);
                                                const newPass = formData.get('new_password') as string;
                                                const confirmPass = formData.get('confirm_password') as string;

                                                if (newPass !== confirmPass) {
                                                    toast({ variant: "destructive", title: "Error", description: "Passwords do not match." });
                                                    return;
                                                }

                                                try {
                                                    await userService.changePassword({
                                                        old_password: formData.get('old_password') as string,
                                                        new_password: newPass,
                                                        new_password_confirm: confirmPass
                                                    });
                                                    toast({ title: "Success", description: "Password changed successfully." });
                                                    (e.target as HTMLFormElement).reset();
                                                } catch (err) {
                                                    toast({ variant: "destructive", title: "Error", description: "Failed to change password. check your old password." });
                                                }
                                            }}>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-1">Current Password</label>
                                                    <input
                                                        name="old_password"
                                                        type="password"
                                                        className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-1">New Password</label>
                                                    <input
                                                        name="new_password"
                                                        type="password"
                                                        className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-1">Confirm New Password</label>
                                                    <input
                                                        name="confirm_password"
                                                        type="password"
                                                        className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all"
                                                    />
                                                </div>
                                                <Button type="submit" variant="outline" className="w-full border-[#1a1a1a] h-12 rounded-xl text-white font-bold hover:bg-[#1a1a1a]">
                                                    Update Password
                                                </Button>
                                            </form>
                                        </div>

                                        <div className="bg-red-500/5 border border-red-500/10 p-6 rounded-3xl">
                                            <h3 className="text-red-500 font-bold mb-2">Danger Zone</h3>
                                            <p className="text-xs text-gray-500 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                                            <Button variant="ghost" className="w-full text-red-500 hover:bg-red-500/10 rounded-xl h-10 text-xs font-bold uppercase tracking-widest">
                                                Delete Account
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "Bookings" && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div>
                                    <h1 className="text-3xl font-bold text-white mb-2">Recent Bookings</h1>
                                    <p className="text-gray-500">View and manage your vehicle rental history.</p>
                                </div>

                                <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl overflow-hidden divide-y divide-[#1a1a1a]">
                                    {bookings.length === 0 ? (
                                        <div className="p-20 text-center">
                                            <div className="bg-secondary/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <Calendar className="w-8 h-8 text-gray-500" />
                                            </div>
                                            <h3 className="text-white font-semibold mb-1">No bookings found</h3>
                                            <p className="text-gray-500 text-sm max-w-xs mx-auto">You haven't made any bookings yet. Browse our vehicles to get started.</p>
                                            <Button
                                                onClick={() => navigate("/vehicles")}
                                                className="mt-6 bg-primary text-primary-foreground"
                                            >
                                                Browse Vehicles
                                            </Button>
                                        </div>
                                    ) : (
                                        bookings.map(booking => (
                                            <div key={booking.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-[#151515] transition-colors">
                                                <div className="flex items-center gap-5">
                                                    <div className="bg-primary/10 p-4 rounded-2xl border border-primary/10">
                                                        <CarIcon className="w-6 h-6 text-primary" />
                                                    </div>
                                                    <div>
                                                        <p className="text-lg text-white font-bold">Booking #{booking.id}</p>
                                                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                                                            <p className="text-xs text-gray-500 flex items-center gap-1.5 font-medium">
                                                                <Calendar className="w-3 h-3 text-primary" />
                                                                {new Date(booking.start_date).toLocaleDateString()} - {new Date(booking.end_date).toLocaleDateString()}
                                                            </p>
                                                            <p className="text-xs text-gray-400 capitalize bg-[#1a1a1a] px-2 py-0.5 rounded-md">
                                                                Status: <span className={
                                                                    booking.status === 'CONFIRMED' ? 'text-green-500' :
                                                                        booking.status === 'PENDING' ? 'text-amber-500' :
                                                                            'text-red-500'
                                                                }>{booking.status}</span>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                                                    <div className="text-left md:text-right">
                                                        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-0.5 font-bold">Total Price</p>
                                                        <p className="text-2xl font-black text-white">${booking.total_price}</p>
                                                    </div>

                                                    {user?.role === "AGENCY" && booking.status === "PENDING" && (
                                                        <div className="flex gap-2">
                                                            <Button
                                                                size="sm"
                                                                onClick={async () => {
                                                                    try {
                                                                        await bookingService.confirmBooking(booking.id);
                                                                        toast({ title: "Booking Confirmed", description: "The booking has been successfully confirmed." });
                                                                        const res = await bookingService.getAllBookings();
                                                                        setBookings(res.data);
                                                                    } catch (err) {
                                                                        toast({ variant: "destructive", title: "Error", description: "Failed to confirm booking." });
                                                                    }
                                                                }}
                                                                className="h-8 text-xs bg-green-600 hover:bg-green-700 text-white border-0"
                                                            >
                                                                Confirm
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="destructive"
                                                                onClick={async () => {
                                                                    const reason = prompt("Enter cancellation reason:");
                                                                    if (!reason) return;
                                                                    try {
                                                                        await bookingService.cancelBooking(booking.id, { reason });
                                                                        toast({ title: "Booking Cancelled", description: "The booking has been successfully cancelled." });
                                                                        const res = await bookingService.getAllBookings();
                                                                        setBookings(res.data);
                                                                    } catch (err) {
                                                                        toast({ variant: "destructive", title: "Error", description: "Failed to cancel booking." });
                                                                    }
                                                                }}
                                                                className="h-8 text-xs bg-red-600 hover:bg-red-700 text-white border-0"
                                                            >
                                                                Decline
                                                            </Button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === "Vehicles" && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <h1 className="text-3xl font-bold text-white mb-2">My Vehicles</h1>
                                        <p className="text-gray-500">Manage your vehicle listings and availability.</p>
                                    </div>
                                    <Button onClick={() => navigate("/vehicles/new")} className="gap-2 rounded-xl h-12 px-6">
                                        <Plus className="w-4 h-4" /> Add Vehicle
                                    </Button>
                                </div>

                                <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl overflow-hidden divide-y divide-[#1a1a1a]">
                                    {cars.length === 0 ? (
                                        <div className="p-20 text-center">
                                            <div className="bg-secondary/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <CarIcon className="w-8 h-8 text-gray-500" />
                                            </div>
                                            <h3 className="text-white font-semibold mb-1">No vehicles found</h3>
                                            <p className="text-gray-500 text-sm max-w-xs mx-auto">You haven't listed any vehicles yet. Start by adding your first one.</p>
                                            <Button
                                                onClick={() => navigate("/vehicles/new")}
                                                className="mt-6 bg-primary text-primary-foreground"
                                            >
                                                Add First Vehicle
                                            </Button>
                                        </div>
                                    ) : (
                                        cars.map(car => (
                                            <div key={car.id} className="p-6 flex items-center justify-between hover:bg-[#151515] transition-colors">
                                                <div className="flex items-center gap-5">
                                                    <div className="w-20 h-16 rounded-xl overflow-hidden bg-[#0a0a0a] border border-[#1a1a1a]">
                                                        {car.primary_image || (car.images && car.images.length > 0) ? (
                                                            <img src={car.primary_image || car.images![0].image} alt="" className="w-full h-full object-cover" />
                                                        ) : (
                                                            <CarIcon className="w-full h-full p-4 text-gray-700" />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-lg font-bold text-white">{car.title}</h4>
                                                        <p className="text-xs text-gray-500 font-medium">
                                                            {car.brand} {car.model} • {car.license_plate}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="h-9 px-4 rounded-lg bg-[#0a0a0a] border-[#1a1a1a] text-white hover:bg-[#1a1a1a]"
                                                        onClick={() => navigate(`/vehicles/${car.id}/edit`)}
                                                    >
                                                        Edit
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-9 px-4 rounded-lg text-red-500 hover:bg-red-500/10"
                                                        onClick={async () => {
                                                            if (!confirm("Are you sure you want to delete this vehicle?")) return;
                                                            try {
                                                                await carService.deleteCar(car.id);
                                                                setCars(cars.filter(c => c.id !== car.id));
                                                                toast({ title: "Success", description: "Vehicle deleted successfully." });
                                                            } catch (error) {
                                                                toast({ variant: "destructive", title: "Error", description: "Failed to delete vehicle." });
                                                            }
                                                        }}
                                                    >
                                                        Delete
                                                    </Button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}

                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
