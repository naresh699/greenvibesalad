"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Drawer from "@/components/ui/Drawer";
import { Eye, EyeOff, Loader2, CheckCircle2, ArrowLeft, UtensilsCrossed, Info, Leaf } from "lucide-react";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  dob?: string;
  gender?: string;
  dietaryInstructions?: string;
  addresses: Address[];
  createdAt: string;
}

interface Address {
  id: string;
  type: string;
  address: string;
  isDefault: boolean;
}

export default function AuthPage() {
  const [view, setView] = useState<"login" | "signup" | "otp" | "forgot-password">("login");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerContent, setDrawerContent] = useState<{ title: string; body: string }>({ title: "", body: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    password: "",
    confirmPassword: ""
  });
  const [forgotEmail, setForgotEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  
  const router = useRouter();

  const getUsers = (): AuthUser[] => {
    if (typeof window === 'undefined') return [];
    const users = localStorage.getItem('greenvibe_users');
    return users ? JSON.parse(users) : [];
  };

  const saveUser = (user: AuthUser) => {
    const users = getUsers();
    const existing = users.findIndex(u => u.email === user.email);
    if (existing >= 0) {
      users[existing] = user;
    } else {
      users.push(user);
    }
    localStorage.setItem('greenvibe_users', JSON.stringify(users));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const users = getUsers();
    const user = users.find(u => u.email === loginData.email && u.password === loginData.password);
    
    if (user) {
      localStorage.setItem('greenvibe_current_user', JSON.stringify(user));
      router.push("/dashboard");
    } else {
      setError("Invalid email or password");
    }
    
    setIsLoading(false);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    if (signupData.password !== signupData.confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }
    
    const users = getUsers();
    if (users.find(u => u.email === signupData.email)) {
      setError("Email already registered");
      setIsLoading(false);
      return;
    }
    
    await new Promise(resolve => setTimeout(resolve, 500));
    setView("otp");
    setOtpSent(true);
    setIsLoading(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: AuthUser = {
      id: "u_" + Date.now(),
      name: signupData.name,
      email: signupData.email,
      phone: signupData.phone,
      password: signupData.password,
      addresses: [],
      createdAt: new Date().toISOString()
    };
    
    saveUser(newUser);
    localStorage.setItem('greenvibe_current_user', JSON.stringify(newUser));
    router.push("/dashboard");
    setIsLoading(false);
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");
    
    const users = getUsers();
    const user = users.find(u => u.email === forgotEmail);
    
    if (!user) {
      setError("Email not found. Please check your email or sign up.");
    } else {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccess("Password reset link has been sent to your email!");
    }
    
    setIsLoading(false);
  };

  const openDrawer = (type: "terms" | "privacy") => {
    if (type === "terms") {
      setDrawerContent({
        title: "Terms of Use",
        body: "By using Green Vibe Salad, you agree to our comprehensive terms. We source the freshest ingredients daily. Orders once placed can be cancelled within 5 minutes. We ensure 100% hygiene standards. Deliveries are subject to traffic and weather conditions. All intellectual property belongs to Green Vibe. We reserve the right to modify prices without prior notice. Customer data is handled as per our privacy policy. Your health is our priority, but we recommend checking allergen information before ordering. Bulk orders require 24-hour advance notice. Subscription plans are non-refundable but can be paused. We use eco-friendly packaging. By continuing, you acknowledge that you have read and understood these terms. Green Vibe is a registered trademark. Any disputes are subject to New Delhi jurisdiction."
      });
    } else {
      setDrawerContent({
        title: "Privacy Policy",
        body: "Your privacy is paramount at Green Vibe. We collect minimal personal data including name, email, phone, and address solely for order processing and delivery. We use industry-standard encryption to protect your payment information. We do not sell your data to third parties. We may use your email for marketing only if you opt-in. Cookies are used to improve your browsing experience. You can request data deletion at any time through your profile settings. We comply with all local data protection laws. Order history is stored for personalized recommendations. Location data is used only for accurate delivery tracking. Our systems are regularly audited for security. If you have any concerns, please contact our privacy officer at privacy@greenvibesalad.com."
      });
    }
    setIsDrawerOpen(true);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-earth-light)] flex flex-col justify-center items-center p-6 bg-cover bg-center relative font-sans">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80')] bg-cover opacity-10"></div>
      
      <div className="absolute top-6 left-6 z-20">
        <Link href="/" className="flex items-center gap-2 text-[var(--color-green-vibe-dark)] hover:text-[var(--color-green-vibe-primary)] font-bold text-sm transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
      
      <div className="absolute top-6 right-6 z-20">
        <Link href="/menu" className="flex items-center gap-2 text-[var(--color-green-vibe-dark)] hover:text-[var(--color-green-vibe-primary)] font-bold text-sm transition-colors">
          <UtensilsCrossed className="w-4 h-4" />
          Browse Menu
        </Link>
      </div>
      
      <div className="w-full max-w-lg bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100 z-10">
        <div className="text-center mb-10">
          <Link href="/" className="text-4xl font-black text-[var(--color-green-vibe-dark)] tracking-tighter italic uppercase">Green Vibe</Link>
        </div>

        {view !== "otp" && view !== "forgot-password" && (
          <div className="flex rounded-full bg-gray-50 p-1.5 mb-10 border border-gray-100">
             <button onClick={() => { setView("login"); setError(""); }} className={`flex-1 py-3 text-sm font-black uppercase tracking-widest rounded-full transition-all cursor-pointer ${view === 'login' ? 'bg-white text-[var(--color-green-vibe-dark)] shadow-md' : 'text-gray-400 hover:text-gray-900'}`}>Sign In</button>
             <button onClick={() => { setView("signup"); setError(""); }} className={`flex-1 py-3 text-sm font-black uppercase tracking-widest rounded-full transition-all cursor-pointer ${view === 'signup' ? 'bg-white text-[var(--color-green-vibe-dark)] shadow-md' : 'text-gray-400 hover:text-gray-900'}`}>Sign Up</button>
          </div>
        )}

        {view === "login" && (
          <form onSubmit={handleLogin} className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium">
                {error}
              </div>
            )}
             <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                <input 
                  type="email" 
                  required 
                  value={loginData.email}
                  onChange={e => setLoginData({...loginData, email: e.target.value})}
                  className="block w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] outline-none transition-all font-medium" 
                  placeholder="hello@greenvibe.com"
                />
             </div>
             <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Password</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required 
                    value={loginData.password}
                    onChange={e => setLoginData({...loginData, password: e.target.value})}
                    className="block w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] outline-none transition-all font-medium pr-14" 
                    placeholder="••••••••"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
             </div>
             <div className="flex justify-between items-center text-sm font-bold">
                <label className="flex items-center gap-3 cursor-pointer text-gray-500 hover:text-gray-900 transition-colors">
                   <input type="checkbox" className="w-5 h-5 text-[var(--color-green-vibe-primary)] border-gray-200 rounded-lg cursor-pointer" />
                   Remember me
                </label>
                <button type="button" onClick={() => setView("forgot-password")} className="text-[var(--color-green-vibe-primary)] hover:underline cursor-pointer">Forgot password?</button>
             </div>
             
             <div className="text-[10px] text-gray-400 text-center font-bold uppercase tracking-wider leading-relaxed px-4">
               By continuing, you agree to our 
               <button type="button" onClick={() => openDrawer('terms')} className="text-[var(--color-green-vibe-primary)] mx-1 hover:underline">Terms of Use</button> 
               and 
               <button type="button" onClick={() => openDrawer('privacy')} className="text-[var(--color-green-vibe-primary)] ml-1 hover:underline">Privacy Policy</button>
             </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-5 mt-4 rounded-2xl text-lg font-black uppercase tracking-widest text-white bg-[var(--color-green-vibe-dark)] hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl hover:shadow-[var(--color-green-vibe-primary-light)] transform hover:scale-[1.02] active:scale-95 cursor-pointer disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign In"}
            </button>
          </form>
        )}

        {view === "signup" && (
          <form onSubmit={handleSignup} className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-500">
            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium">
                {error}
              </div>
            )}
             <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={signupData.name}
                  onChange={e => setSignupData({...signupData, name: e.target.value})}
                  className="block w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] outline-none font-medium transition-all" 
                  placeholder="John Doe"
                />
             </div>
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Email</label>
                  <input 
                    type="email" 
                    required 
                    value={signupData.email}
                    onChange={e => setSignupData({...signupData, email: e.target.value})}
                    className="block w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] outline-none font-medium transition-all" 
                    placeholder="john@email.com"
                  />
               </div>
               <div className="space-y-2">
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Mobile</label>
                  <input 
                    type="tel" 
                    required 
                    value={signupData.phone}
                    onChange={e => setSignupData({...signupData, phone: e.target.value})}
                    className="block w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] outline-none font-medium transition-all" 
                    placeholder="+91 98999 12259"
                  />
               </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Password</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      required 
                      value={signupData.password}
                      onChange={e => setSignupData({...signupData, password: e.target.value})}
                      className="block w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] outline-none font-medium transition-all pr-14" 
                      placeholder="••••••••"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Confirm</label>
                  <input 
                    type="password" 
                    required 
                    value={signupData.confirmPassword}
                    onChange={e => setSignupData({...signupData, confirmPassword: e.target.value})}
                    className="block w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] outline-none font-medium transition-all" 
                    placeholder="••••••••"
                  />
                </div>
             </div>
             
             <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer group">
                   <input type="checkbox" required className="mt-1 w-5 h-5 text-[var(--color-green-vibe-primary)] border-gray-200 rounded-lg cursor-pointer" />
                   <span className="text-xs font-bold text-gray-400 uppercase tracking-tight leading-relaxed group-hover:text-gray-600 transition-colors">
                     I agree to the <button type="button" onClick={() => openDrawer('terms')} className="text-[var(--color-green-vibe-primary)] hover:underline">Terms of Use</button> and <button type="button" onClick={() => openDrawer('privacy')} className="text-[var(--color-green-vibe-primary)] hover:underline">Privacy Policy</button>.
                   </span>
                </label>
             </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-5 mt-4 rounded-2xl text-lg font-black uppercase tracking-widest text-white bg-[var(--color-green-vibe-dark)] hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl hover:shadow-[var(--color-green-vibe-primary-light)] transform hover:scale-[1.02] active:scale-95 cursor-pointer disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Account"}
            </button>
          </form>
        )}

        {view === "otp" && (
           <form onSubmit={handleVerifyOtp} className="space-y-8 text-center animate-in fade-in slide-in-from-bottom-6 duration-500">
              <div>
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[var(--color-green-vibe-primary)]" />
                </div>
                <h2 className="text-3xl font-black text-[var(--color-green-vibe-dark)] tracking-tight uppercase italic mb-2">Verify Email</h2>
                <p className="text-sm font-bold text-gray-400">Enter the 6-digit code sent to {signupData.email}</p>
              </div>
              
              <div className="flex justify-center gap-3 my-8">
                {[0,1,2,3,4,5].map(i => (
                  <input 
                    key={i} 
                    id={`otp-${i}`}
                    type="text" 
                    maxLength={1} 
                    value={otp[i]}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => handleOtpKeyDown(i, e)}
                    className="w-12 h-16 text-center text-2xl font-black rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] outline-none transition-all" 
                  />
                ))}
              </div>

              <button 
                type="submit" 
                disabled={isLoading || otp.some(d => !d)}
                className="w-full py-5 rounded-2xl text-lg font-black uppercase tracking-widest text-white bg-[var(--color-green-vibe-dark)] hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify & Continue"}
              </button>

              <button type="button" onClick={() => setView("signup")} className="text-[var(--color-green-vibe-primary)] text-sm font-black uppercase tracking-widest hover:underline cursor-pointer">
                 &#8592; Back to Sign Up
              </button>
           </form>
        )}

        {view === "forgot-password" && (
           <form onSubmit={handleForgotPassword} className="space-y-8 text-center animate-in fade-in slide-in-from-bottom-6 duration-500">
              {error && (
                <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium text-left">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-50 text-green-600 px-4 py-3 rounded-xl text-sm font-medium text-left flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> {success}
                </div>
              )}
              <div>
                <h2 className="text-3xl font-black text-[var(--color-green-vibe-dark)] tracking-tight uppercase italic mb-2">Reset Password</h2>
                <p className="text-sm font-bold text-gray-400">Enter your email and we&apos;ll send you a link to reset your password.</p>
              </div>
              
              <div className="space-y-2 text-left">
                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                <input 
                  type="email" 
                  required 
                  value={forgotEmail}
                  onChange={e => setForgotEmail(e.target.value)}
                  className="block w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] outline-none font-medium transition-all" 
                  placeholder="hello@greenvibe.com"
                />
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-5 rounded-2xl text-lg font-black uppercase tracking-widest text-white bg-[var(--color-green-vibe-dark)] hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send Reset Link"}
              </button>

              <button type="button" onClick={() => setView("login")} className="text-[var(--color-green-vibe-primary)] text-sm font-black uppercase tracking-widest hover:underline cursor-pointer">
                 &#8592; Back to Sign In
              </button>
           </form>
        )}
      </div>

      <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title={drawerContent.title}>
        <div className="text-gray-600 leading-relaxed space-y-6">
          {drawerContent.body.split('. ').map((para, i) => (
            <p key={i}>{para}.</p>
          ))}
          <div className="pt-10 border-t border-gray-100">
            <h4 className="text-xl font-black text-gray-900 mb-4 uppercase italic">Detailed Sections</h4>
            {[1,2,3,4,5].map(i => (
              <div key={i} className="mb-8">
                <h5 className="font-black text-gray-800 mb-2 uppercase tracking-widest text-xs">Section {i}: Privacy & Security</h5>
                <p className="text-sm text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              </div>
            ))}
          </div>
        </div>
      </Drawer>
    </div>
  )
}