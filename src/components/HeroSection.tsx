import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Download, Monitor, LogIn, User, LogOut } from "lucide-react";
import { AuthModal } from "./AuthModal";
import { EmailSubscription } from "./EmailSubscription";
import { getCurrentUser, signOutUser } from "../lib/supabase";
import { toast } from "sonner@2.0.3";

export function HeroSection() {
  const [user, setUser] = useState<any>(null);
  
  useEffect(() => {
    const checkUser = async () => {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    };
    checkUser();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOutUser();
      setUser(null);
      toast.success("Signed out successfully");
    } catch (error) {
      toast.error("Failed to sign out");
    }
  };

  const handleAuthSuccess = async () => {
    const currentUser = await getCurrentUser();
    setUser(currentUser);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Auth buttons in top right */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-orange-700 bg-white/80 px-3 py-1 rounded-full">
              {user.email}
            </span>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleSignOut}
              className="bg-white/90 backdrop-blur-sm border border-orange-200 text-orange-700 hover:bg-orange-50"
            >
              <LogOut className="w-4 h-4 mr-1" />
              Sign Out
            </Button>
          </div>
        ) : (
          <AuthModal onSuccess={handleAuthSuccess}>
            <Button 
              variant="outline"
              className="bg-white/90 backdrop-blur-sm border border-orange-200 text-orange-700 hover:bg-orange-50"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          </AuthModal>
        )}
      </div>

      {/* Spiritual gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-orange-200 to-amber-200"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-orange-300/30 via-yellow-200/20 to-amber-300/40"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-orange-300/20 to-yellow-300/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-bl from-amber-300/20 to-orange-300/20 rounded-full blur-xl"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="mb-8">
          {/* Temple Sanathan Logo/Brand */}
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1730758505788-cf4b8269f789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW5kdSUyMHRlbXBsZSUyMGxvZ28lMjBpY29ufGVufDF8fHx8MTc1Njk5NDM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                alt="Temple Sanathan Logo" 
                className="w-12 h-12 object-cover rounded-lg" 
              />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-700 to-amber-700 bg-clip-text text-transparent">
              Temple Sanathan
            </h1>
          </div>
        </div>

        {/* Main headline */}
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-800 mb-6 leading-tight">
          Discover Temples &<br />
          <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
            Festivals
          </span>
        </h2>
        
        {/* Description */}
        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
          Connect with your spiritual journey through our comprehensive app featuring temple locations, 
          festival calendars, devotional stories, and a vibrant spiritual community.
        </p>

        {/* Download buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg" 
            className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 min-w-[200px]"
          >
            <Monitor className="w-5 h-5 mr-2" />
            Windows .exe
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 min-w-[200px]"
          >
            <Download className="w-5 h-5 mr-2" />
            Mobile .apk
          </Button>
        </div>

        {/* Email subscription */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-700 mb-4">
            Stay updated with temple festivals and events
          </h3>
          <EmailSubscription />
        </div>

        {/* Hero image hint */}
        <div className="text-sm text-gray-600">
          Join our growing community of 100+ devotees exploring 150+ temples
        </div>
      </div>
    </section>
  );
}