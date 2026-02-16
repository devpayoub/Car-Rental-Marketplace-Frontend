import { Link } from "react-router-dom";
import { ChevronRight, Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { contactService } from "@/api/contact/contact.api";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({ variant: "destructive", title: "Validation Error", description: "Please fill in all required fields." });
      return;
    }
    setLoading(true);
    try {
      await contactService.submitContactForm(form);
      toast({ title: "Message Sent!", description: "We've received your message and will get back to you soon." });
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      toast({ variant: "destructive", title: "Submission Failed", description: "Could not send message. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />

      <div className="bg-[#0a0a0a] border-b border-[#1a1a1a]">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-4 uppercase tracking-widest font-bold">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white">Contact</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">Get in Touch</h1>
          <p className="text-gray-500 mt-2 max-w-xl">Have questions about our premium rentals? Our team is here to help you 24/7.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-8">
            <div className="grid grid-cols-1 gap-6">
              {[
                { icon: MapPin, label: "Official Address", value: "456 5th Avenue, New York, NY 10018" },
                { icon: Phone, label: "Support Phone", value: "+216 55 555 555" },
                { icon: Mail, label: "Email Contact", value: "support@carento.com" },
                { icon: Clock, label: "Working Hours", value: "Mon-Sat: 9AM-8PM" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5 bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 hover:border-primary/30 transition-all group">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 border border-primary/10 group-hover:bg-primary/20 transition-all">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-gray-500 uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-white font-bold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="flex-1">
            <div className="bg-[#111111] border border-[#1a1a1a] rounded-3xl p-8 md:p-12">
              <h3 className="text-2xl font-black text-white mb-8">Send Us a message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-5 py-4 text-sm text-white focus:outline-none focus:border-primary transition-all placeholder:text-gray-700 font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-5 py-4 text-sm text-white focus:outline-none focus:border-primary transition-all placeholder:text-gray-700 font-medium"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="+216 55 555 555"
                      className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-5 py-4 text-sm text-white focus:outline-none focus:border-primary transition-all placeholder:text-gray-700 font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Subject</label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      placeholder="Booking inquiry"
                      className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-5 py-4 text-sm text-white focus:outline-none focus:border-primary transition-all placeholder:text-gray-700 font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Your Message *</label>
                  <textarea
                    rows={6}
                    required
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what you need..."
                    className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-5 py-4 text-sm text-white focus:outline-none focus:border-primary transition-all placeholder:text-gray-700 resize-none font-medium"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full md:w-auto bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" /> {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
