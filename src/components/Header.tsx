import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, Sun, Moon, ChevronDown, User, Plus, LogOut } from "lucide-react";
import { useTheme } from "@/lib/themeProvider";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Vehicles", href: "/vehicles" },
  { label: "Agencies", href: "/agencies" },
  { label: "About", href: "/about" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <header className="w-full z-50 relative">
      {/* Top Bar */}
      <div className="bg-secondary border-b border-border">
        <div className="container mx-auto px-4 flex items-center justify-between h-10 text-xs">
          <div className="flex items-center gap-4">
            <a href="tel:+1234567890" className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
              <Phone className="w-3 h-3" /> +1 (234) 567-890
            </a>
            <a href="mailto:info@carento.com" className="hidden sm:flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
              <Mail className="w-3 h-3" /> info@carento.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-primary font-semibold">800+ Special Collection Cars</span>
            <button
              onClick={toggleTheme}
              className="p-1 rounded-md hover:bg-accent transition-colors text-muted-foreground"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="bg-background/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">C</span>
            </div>
            <span className="text-xl font-bold text-foreground">Carento</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === link.href
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 text-sm font-medium">
                    <User className="w-4 h-4" />
                    {firstName}
                    <ChevronDown className="w-3 h-3 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard" className="cursor-pointer">Dashboard</Link>
                  </DropdownMenuItem>

                  {user?.role === "AGENCY" && (
                    <DropdownMenuItem asChild>
                      <Link to="/vehicles/new" className="cursor-pointer">Add Vehicle</Link>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuItem asChild>
                    <Link to="/dashboard" className="cursor-pointer">Booking List</Link>
                  </DropdownMenuItem>

                  {user?.role === "ADMIN" && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin" className="cursor-pointer">Admin Panel</Link>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-destructive focus:text-destructive cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/auth" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <User className="w-4 h-4" /> Sign In
              </Link>
            )}

            {user?.role === "AGENCY" && (
              <Link
                to="/vehicles/new"
                className="flex items-center gap-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Listing
              </Link>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-foreground"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-background border-t border-border">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2 pt-3 border-t border-border">
                {isAuthenticated ? (
                  <Button variant="outline" onClick={logout} className="flex-1">
                    Log out ({firstName})
                  </Button>
                ) : (
                  <Link to="/auth" className="flex-1 text-center py-2 text-sm text-muted-foreground border border-border rounded-lg">
                    Sign In
                  </Link>
                )}

                <Link to="/auth" className="flex-1 text-center py-2 text-sm bg-primary text-primary-foreground rounded-lg font-semibold">
                  Add Listing
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
