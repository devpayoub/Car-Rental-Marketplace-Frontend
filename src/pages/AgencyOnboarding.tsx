import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building, MapPin, Phone, Mail, Globe, Upload, Info, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { agencyService } from "@/api/agency/agency.api";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

const AgencyOnboarding = () => {
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get("name") as string,
            description: formData.get("description") as string,
            location_city: formData.get("city") as string,
            location_country: formData.get("country") as string,
            phone: formData.get("phone") as string,
            email: formData.get("email") as string,
            website: formData.get("website") as string,
            logo: ""
        };

        try {
            await agencyService.createAgency(data);
            toast({
                title: "Application Submitted",
                description: "Your agency application is now pending admin approval."
            });
            navigate("/dashboard");
        } catch (err) {
            toast({
                variant: "destructive",
                title: "Registration Failed",
                description: "Please check your details and try again."
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#070707] text-white">
            <Header />

            <main className="container mx-auto px-4 py-16">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
                            <Building className="w-3 h-3" />
                            Partner Program
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Register Your Agency</h1>
                        <p className="text-gray-500 text-lg">Join our marketplace and start listing your fleet today.</p>
                    </div>

                    <div className="bg-[#111] border border-[#1a1a1a] rounded-3xl overflow-hidden">
                        <div className="p-8 md:p-12">
                            <form onSubmit={handleSubmit} className="space-y-8">
                                {/* Brand Identity */}
                                <section>
                                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                        <span className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center text-sm">1</span>
                                        Brand Identity
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Agency Name</label>
                                            <input
                                                name="name"
                                                required
                                                placeholder="e.g. Premium Rentals Co."
                                                className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-sm focus:border-primary focus:outline-none transition-all"
                                            />
                                        </div>
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Description</label>
                                            <textarea
                                                name="description"
                                                required
                                                rows={4}
                                                placeholder="Tell us about your agency and fleet..."
                                                className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-sm focus:border-primary focus:outline-none transition-all resize-none"
                                            />
                                        </div>
                                    </div>
                                </section>

                                <div className="h-px bg-[#1a1a1a]" />

                                {/* Contact & Location */}
                                <section>
                                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                        <span className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center text-sm">2</span>
                                        Contact & Location
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Business Email</label>
                                            <input
                                                name="email"
                                                type="email"
                                                required
                                                placeholder="contact@agency.com"
                                                className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-sm focus:border-primary focus:outline-none transition-all"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Phone Number</label>
                                            <input
                                                name="phone"
                                                required
                                                placeholder="+1 (555) 000-0000"
                                                className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-sm focus:border-primary focus:outline-none transition-all"
                                            />
                                        </div>
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Website (Optional)</label>
                                            <div className="relative">
                                                <Globe className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                                <input
                                                    name="website"
                                                    type="url"
                                                    placeholder="https://www.youragency.com"
                                                    className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl pl-11 pr-4 py-3 text-sm focus:border-primary focus:outline-none transition-all"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-500 uppercase tracking-widest">City</label>
                                            <input
                                                name="city"
                                                required
                                                placeholder="Paris"
                                                className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-sm focus:border-primary focus:outline-none transition-all"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Country</label>
                                            <input
                                                name="country"
                                                required
                                                placeholder="France"
                                                className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-sm focus:border-primary focus:outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                </section>

                                <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 flex gap-4">
                                    <Info className="w-6 h-6 text-primary shrink-0" />
                                    <div>
                                        <p className="text-sm font-bold text-white mb-1">Approval Process</p>
                                        <p className="text-xs text-gray-500 leading-relaxed">
                                            After submission, an administrator will review your application within 24-48 hours. You will receive an email once your account is activated.
                                        </p>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full h-14 bg-primary text-primary-foreground text-lg font-black rounded-2xl hover:scale-[1.01] active:scale-[0.99] transition-all shadow-xl shadow-primary/20"
                                >
                                    {loading ? "Processing..." : "Submit Registration"}
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AgencyOnboarding;
