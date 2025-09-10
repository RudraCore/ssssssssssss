import { useState } from "react";
import { Button } from "./ui/button";
import { Download, Monitor, Instagram, Mail, MessageCircle, Clock } from "lucide-react";

export function Footer() {
  const [showDesktopMessage, setShowDesktopMessage] = useState(false);

  const handleDesktopDownload = () => {
    setShowDesktopMessage(true);
    setTimeout(() => setShowDesktopMessage(false), 3000);
  };

  const handleMobileDownload = () => {
    window.open("https://drive.google.com/file/d/1OTpLVlA0dJmnqrSuaiWjrIwg46vlCAIG/view?usp=sharing", "_blank");
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1730758505788-cf4b8269f789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW5kdSUyMHRlbXBsZSUyMGxvZ28lMjBpY29ufGVufDF8fHx8MTc1Njk5NDM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                  alt="Temple Sanathan Logo" 
                  className="w-8 h-8 object-cover rounded-lg" 
                />
              </div>
              <h3 className="text-2xl font-bold">Temple Sanathan</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Your digital companion for spiritual discovery. Find 150+ temples, 
              read devotional stories, and connect with our growing community of 100+ users.
            </p>
            
            {/* Download buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                variant="outline" 
                className="border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white transition-colors"
                onClick={handleDesktopDownload}
              >
                <Monitor className="w-4 h-4 mr-2" />
                Windows .exe
              </Button>
              <Button 
                variant="outline" 
                className="border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white transition-colors"
                onClick={handleMobileDownload}
              >
                <Download className="w-4 h-4 mr-2" />
                Mobile .apk
              </Button>
            </div>

            {/* Desktop message */}
            {showDesktopMessage && (
              <div className="mt-4 p-3 bg-blue-900/50 rounded-lg border border-blue-700">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <p className="text-sm text-blue-300">Desktop version will be released in a few days!</p>
                </div>
              </div>
            )}
          </div>

          {/* Links section */}
          <div>
            <h4 className="font-bold mb-6 text-orange-400">Features</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="/temple-search" className="hover:text-orange-400 transition-colors">Temple Search</a></li>
              <li><a href="/devotional-stories" className="hover:text-orange-400 transition-colors">Devotional Stories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-orange-400">Support</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="/help-center" className="hover:text-orange-400 transition-colors">Help Center</a></li>
              <li><a href="/contact-us" className="hover:text-orange-400 transition-colors">Contact Us</a></li>
              <li><a href="/privacy-policy" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
              <li><a href="/terms-of-service" className="hover:text-orange-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Social media */}
        <div className="mt-16 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            {/* Social media */}
            <div className="flex items-center gap-6">
              <span className="text-gray-400">Connect with us:</span>
              <div className="flex gap-4">
                <a href="https://discord.gg/eDBmRg7Vns" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-700 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/rudracore_official?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-700 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="mailto:rudracore@gmail.com" className="w-10 h-10 bg-gray-700 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-gray-900 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
            <div>
              © 2025 Temple Sanathan. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <a href="/privacy-policy" className="hover:text-orange-400 transition-colors">Privacy</a>
              <a href="/terms-of-service" className="hover:text-orange-400 transition-colors">Terms</a>
              <a href="/help-center" className="hover:text-orange-400 transition-colors">Support</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}