import { Link } from "react-router-dom";
import { ChevronRight, User, Calendar } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/carData";

const extraPosts = [
  { id: 4, title: "Luxury Car Maintenance: Tips from the Experts", image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600&h=400&fit=crop", tag: "Maintenance", date: "Dec 28, 2024", author: "Tom Harris" },
  { id: 5, title: "Best SUVs for Off-Road Adventures in 2025", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop", tag: "SUV", date: "Dec 20, 2024", author: "Lisa Park" },
  { id: 6, title: "Understanding Car Insurance: A Complete Guide", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop", tag: "Guide", date: "Dec 15, 2024", author: "James Wilson" },
];

const allPosts = [...blogPosts, ...extraPosts];

const News = () => (
  <div className="min-h-screen bg-background">
    <Header />

    <div className="bg-secondary/50 border-b border-border">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">News</span>
        </div>
        <h1 className="text-3xl font-bold text-foreground">Latest News & Articles</h1>
      </div>
    </div>

    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allPosts.map(post => (
          <div key={post.id} className="bg-card border border-border rounded-xl overflow-hidden group hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
            <div className="overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded">{post.tag}</span>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" /> {post.date}
                </div>
              </div>
              <h3 className="font-bold text-foreground group-hover:text-primary transition-colors mb-3 line-clamp-2">{post.title}</h3>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <User className="w-3.5 h-3.5" /> {post.author}
                </div>
                <a href="#" className="text-primary font-semibold inline-flex items-center gap-1 text-sm hover:underline">
                  Read More <ChevronRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <Footer />
  </div>
);

export default News;
