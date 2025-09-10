import { useState, useEffect } from "react";
import { Clock, Sparkles } from "lucide-react";

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);
  const [isReleased, setIsReleased] = useState(false);

  useEffect(() => {
    // Release time: September 10, 2025 at 17:01
    const releaseTime = new Date("2025-09-10T17:01:00").getTime();
    
    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = releaseTime - now;

      if (difference <= 0) {
        setIsReleased(true);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  if (isReleased) {
    return null;
  }

  if (!timeLeft) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full text-center">
        {/* Logo */}
        <div className="mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1730758505788-cf4b8269f789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW5kdSUyMHRlbXBsZSUyMGxvZ29%MjBpY29ufGVufDF8fHx8MTc1Njk5NDM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
              alt="Temple Sanathan Logo" 
              className="w-16 h-16 object-cover rounded-xl" 
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-4">
            Temple Sanathan
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-2">
            Your Spiritual Journey Begins Soon
          </p>
          <div className="flex items-center justify-center gap-2 text-orange-600">
            <Sparkles className="w-5 h-5" />
            <span className="text-lg">Coming Very Soon</span>
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        {/* Countdown */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Clock className="w-6 h-6 text-orange-600" />
            <h2 className="text-2xl font-semibold text-gray-800">Launch Countdown</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-orange-100">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                {timeLeft.days.toString().padStart(2, '0')}
              </div>
              <div className="text-gray-600 uppercase tracking-wide text-sm">Days</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-orange-100">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                {timeLeft.hours.toString().padStart(2, '0')}
              </div>
              <div className="text-gray-600 uppercase tracking-wide text-sm">Hours</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-orange-100">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                {timeLeft.minutes.toString().padStart(2, '0')}
              </div>
              <div className="text-gray-600 uppercase tracking-wide text-sm">Minutes</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-orange-100">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                {timeLeft.seconds.toString().padStart(2, '0')}
              </div>
              <div className="text-gray-600 uppercase tracking-wide text-sm">Seconds</div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-orange-100">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Discover Sacred Temples & Festivals
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Temple Sanathan is your digital companion for spiritual discovery across 
              Telangana and Andhra Pradesh. Explore 150+ temples, discover festival calendars, 
              and connect with our growing spiritual community.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="p-4">
                <div className="text-2xl font-bold text-orange-600 mb-1">150+</div>
                <div className="text-gray-600 text-sm">Sacred Temples</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-orange-600 mb-1">100+</div>
                <div className="text-gray-600 text-sm">Active Users</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-orange-600 mb-1">24/7</div>
                <div className="text-gray-600 text-sm">Spiritual Guidance</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-gray-500 text-sm">
          <p>Built with devotion for the spiritual community</p>
        </div>
      </div>
    </div>
  );
}