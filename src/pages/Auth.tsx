import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, CheckSquare, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { userService } from "@/api/user/user.api";
import { useAuth } from "@/contexts/AuthContext";
import { AxiosError } from "axios";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password2: "",
    phone: "",
    role: "CUSTOMER" as "CUSTOMER" | "AGENCY",
    tc: false
  });

  const { toast } = useToast();
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // Login Logic
        const response = await userService.login({
          email: form.email,
          password: form.password
        });

        const tokenData = response.data.token;

        if (tokenData && tokenData.access) {
          login(tokenData);
          toast({
            title: "Welcome back!",
            description: response.data.msg || "You have successfully signed in.",
          });
          navigate("/");
        } else {
          console.error("Login successful but no token found in response:", response.data);
          toast({
            variant: "destructive",
            title: "Login Error",
            description: "Server returned success but no authentication token was found.",
          });
        }
      } else {
        // Registration Logic
        if (form.password !== form.password2) {
          toast({
            variant: "destructive",
            title: "Passwords do not match",
            description: "Please make sure your passwords match.",
          });
          setLoading(false);
          return;
        }

        if (!form.tc) {
          toast({
            variant: "destructive",
            title: "Terms Required",
            description: "Please accept the terms and conditions.",
          });
          setLoading(false);
          return;
        }

        const regResponse = await userService.register({
          email: form.email,
          name: form.name,
          password: form.password,
          password2: form.password2,
          role: form.role,
          phone: form.role === "AGENCY" ? form.phone : undefined,
          tc: form.tc
        });

        toast({
          title: "Account created!",
          description: regResponse.data.msg || "Your account has been created successfully. Please sign in.",
        });
        setIsLogin(true);
      }
    } catch (error: any) {
      const axiosError = error as AxiosError<any>;
      const errorMessage = axiosError.response?.data?.message ||
        axiosError.response?.data?.detail ||
        "An unexpected error occurred. Please try again.";

      toast({
        variant: "destructive",
        title: isLogin ? "Login Failed" : "Registration Failed",
        description: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setForm({ name: "", email: "", password: "", password2: "", phone: "", role: "CUSTOMER", tc: false });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-foreground font-bold text-lg">C</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-muted-foreground mt-1 text-sm">
              {isLogin
                ? "Sign in to access your account"
                : "Join Carento to start listing vehicles"}
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            {/* Tab Switcher */}
            <div className="flex bg-secondary rounded-lg p-1 mb-6">
              <button
                onClick={() => isLogin || toggleMode()}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${isLogin
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                Sign In
              </button>
              <button
                onClick={() => !isLogin || toggleMode()}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${!isLogin
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, role: "CUSTOMER" })}
                      className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${form.role === "CUSTOMER"
                        ? "bg-primary/10 border-primary text-primary"
                        : "bg-background border-border text-muted-foreground hover:border-primary/50"
                        }`}
                    >
                      Customer
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, role: "AGENCY" })}
                      className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${form.role === "AGENCY"
                        ? "bg-primary/10 border-primary text-primary"
                        : "bg-background border-border text-muted-foreground hover:border-primary/50"
                        }`}
                    >
                      Agency
                    </button>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        placeholder="John Doe"
                        className="pl-10"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number {form.role === "CUSTOMER" && "(Optional)"}</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">+216</span>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="55 555 555"
                        className="pl-12"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        required={form.role === "AGENCY"}
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="pl-10"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  {isLogin && (
                    <button type="button" className="text-xs text-primary hover:underline">
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pl-10 pr-10"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="password2">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="password2"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="pl-10 pr-10"
                        value={form.password2}
                        onChange={(e) => setForm({ ...form, password2: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, tc: !form.tc })}
                      className="text-primary focus:outline-none"
                    >
                      {form.tc ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                    </button>
                    <Label htmlFor="tc" className="text-sm font-normal cursor-pointer" onClick={() => setForm({ ...form, tc: !form.tc })}>
                      I agree to the <Link to="#" className="text-primary hover:underline">Terms of Service</Link> and <Link to="#" className="text-primary hover:underline">Privacy Policy</Link>
                    </Label>
                  </div>
                </>
              )}

              <Button type="submit" className="w-full gap-2" disabled={loading}>
                {loading ? "Please wait..." : (isLogin ? "Sign In" : "Create Account")}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-card px-2 text-muted-foreground">or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" type="button" className="text-sm">
                Google
              </Button>
              <Button variant="outline" type="button" className="text-sm">
                Facebook
              </Button>
            </div>
          </div>

          {!isLogin && (
            <p className="text-center text-xs text-muted-foreground mt-6">
              Already have an account?{" "}
              <button onClick={() => setIsLogin(true)} className="text-primary hover:underline font-medium">
                Sign in
              </button>
            </p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Auth;
