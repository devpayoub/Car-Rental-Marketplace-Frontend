import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Users,
    CheckCircle,
    XCircle,
    ExternalLink,
    Shield,
    Building,
    TrendingUp,
    Clock
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { agencyService } from "@/api/agency/agency.api";
import { adminService } from "@/api/admin/admin.api";
import { Agency } from "@/api/types";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

const AdminDashboard = () => {
    const [agencies, setAgencies] = useState<Agency[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();

    useEffect(() => {
        // Basic protection: only admins can see this
        if (user && user.role !== 'ADMIN') {
            navigate('/dashboard');
            return;
        }

        fetchAgencies();
    }, [user, navigate]);

    const fetchAgencies = async () => {
        setLoading(true);
        try {
            // Fetch all agencies, showing PENDING ones at the top might be better
            const result = await agencyService.getAllAgencies();
            // Sort: PENDING first, then APPROVED, then REJECTED
            const sorted = [...result.data].sort((a, b) => {
                if (a.status === 'PENDING' && b.status !== 'PENDING') return -1;
                if (a.status !== 'PENDING' && b.status === 'PENDING') return 1;
                return 0;
            });
            setAgencies(sorted);
        } catch (err) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to load agencies."
            });
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (id: number) => {
        try {
            await adminService.approveAgency(id);
            toast({ title: "Success", description: "Agency has been approved." });
            fetchAgencies();
        } catch (err) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to approve agency."
            });
        }
    };

    const handleReject = async (id: number) => {
        if (!window.confirm("Are you sure you want to reject this agency?")) return;
        try {
            await adminService.rejectAgency(id);
            toast({ title: "Agency Rejected", description: "The agency application was rejected." });
            fetchAgencies();
        } catch (err) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to reject agency."
            });
        }
    };

    return (
        <div className="min-h-screen bg-[#070707] text-white">
            <Header />

            <main className="container mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <div className="flex items-center gap-2 text-primary mb-2 text-sm font-bold tracking-widest uppercase">
                            <Shield className="w-4 h-4" />
                            Admin Control Panel
                        </div>
                        <h1 className="text-4xl font-black tracking-tight">System Moderation</h1>
                        <p className="text-gray-500 mt-2">Manage agency applications and ensure platform quality.</p>
                    </div>

                    <div className="grid grid-cols-2 md:flex gap-4">
                        <div className="bg-[#111] border border-[#222] p-4 rounded-2xl">
                            <p className="text-xs font-bold text-gray-500 uppercase mb-1">Pending</p>
                            <p className="text-2xl font-black text-white">{agencies.filter(a => a.status === 'PENDING').length}</p>
                        </div>
                        <div className="bg-[#111] border border-[#222] p-4 rounded-2xl">
                            <p className="text-xs font-bold text-gray-500 uppercase mb-1">Approved</p>
                            <p className="text-2xl font-black text-primary">{agencies.filter(a => a.status === 'APPROVED').length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-[#111] border border-[#1a1a1a] rounded-3xl overflow-hidden">
                    <div className="p-6 border-b border-[#222] flex items-center justify-between">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Building className="w-5 h-5 text-gray-500" />
                            Agency Applications
                        </h2>
                        <Button variant="ghost" className="text-xs text-gray-500" onClick={fetchAgencies}>Refresh List</Button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#0c0c0c] border-b border-[#1a1a1a]">
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Agency Name</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Contact Details</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Location</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#1a1a1a]">
                                {loading ? (
                                    [1, 2, 3].map(i => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan={6} className="px-6 py-8 bg-[#111]/50"></td>
                                        </tr>
                                    ))
                                ) : agencies.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                            No agencies found.
                                        </td>
                                    </tr>
                                ) : agencies.map((agency) => (
                                    <tr key={agency.id} className="hover:bg-[#151515] transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-[#222] rounded-lg flex items-center justify-center font-black text-primary">
                                                    {agency.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-white">{agency.name}</p>
                                                    <p className="text-xs text-gray-500">ID: #{agency.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-sm font-medium text-gray-300">{agency.email}</p>
                                            <p className="text-xs text-gray-500">{agency.phone}</p>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-sm text-gray-300 font-medium">{agency.location_city}</p>
                                            <p className="text-xs text-gray-500">{agency.location_country}</p>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-widest uppercase ${agency.status === 'PENDING' ? 'bg-amber-500/10 text-amber-500' :
                                                    agency.status === 'APPROVED' ? 'bg-primary/10 text-primary' :
                                                        'bg-red-500/10 text-red-500'
                                                }`}>
                                                {agency.status === 'PENDING' && <Clock className="w-3 h-3 mr-1" />}
                                                {agency.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-gray-500 font-medium">
                                            {agency.created_at ? new Date(agency.created_at).toLocaleDateString() : 'N/A'}
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                {agency.status === 'PENDING' ? (
                                                    <>
                                                        <button
                                                            onClick={() => handleApprove(agency.id)}
                                                            className="p-2 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-lg transition-all"
                                                            title="Approve"
                                                        >
                                                            <CheckCircle className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleReject(agency.id)}
                                                            className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all"
                                                            title="Reject"
                                                        >
                                                            <XCircle className="w-4 h-4" />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <Link
                                                        to={`/agencies/${agency.id}`}
                                                        className="p-2 bg-gray-500/10 text-gray-400 hover:bg-gray-500 hover:text-white rounded-lg transition-all"
                                                    >
                                                        <ExternalLink className="w-4 h-4" />
                                                    </Link>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AdminDashboard;
