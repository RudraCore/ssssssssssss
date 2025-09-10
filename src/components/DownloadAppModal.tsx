import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Download, Monitor, Smartphone, X, Clock } from "lucide-react";

interface DownloadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  templeName?: string;
}

export function DownloadAppModal({ isOpen, onClose, templeName }: DownloadAppModalProps) {
  const [showDesktopMessage, setShowDesktopMessage] = useState(false);

  const handleDesktopDownload = () => {
    setShowDesktopMessage(true);
  };

  const handleMobileDownload = () => {
    window.open("https://drive.google.com/file/d/1OTpLVlA0dJmnqrSuaiWjrIwg46vlCAIG/view?usp=sharing", "_blank");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                <Download className="w-4 h-4 text-white" />
              </div>
              Download Temple Sanathan
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <DialogDescription>
            Download our app to access detailed temple information and connect with our spiritual community.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {templeName && (
            <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
              <p className="text-sm text-orange-800">
                To view detailed information about <span className="font-medium">{templeName}</span>, 
                please download our app.
              </p>
            </div>
          )}

          {showDesktopMessage && (
            <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-blue-600" />
                <p className="text-sm font-medium text-blue-800">Coming Soon!</p>
              </div>
              <p className="text-sm text-blue-700">
                Desktop version will be released in a few days. Stay tuned!
              </p>
            </div>
          )}
          
          <div className="space-y-4">
            <h3 className="font-medium text-gray-800">Choose your platform:</h3>
            
            <div className="grid gap-3">
              <Button 
                size="lg" 
                className="bg-black hover:bg-gray-800 text-white px-6 py-4 justify-start h-auto"
                onClick={handleDesktopDownload}
              >
                <Monitor className="w-5 h-5 mr-3" />
                <div className="text-left">
                  <div className="font-medium">Windows Desktop</div>
                  <div className="text-sm opacity-80">Download .exe file</div>
                </div>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-6 py-4 justify-start h-auto"
                onClick={handleMobileDownload}
              >
                <Smartphone className="w-5 h-5 mr-3" />
                <div className="text-left">
                  <div className="font-medium">Mobile Android</div>
                  <div className="text-sm opacity-80">Download .apk file</div>
                </div>
              </Button>
            </div>
          </div>
          
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">
              Get access to detailed temple information, devotional stories, 
              and connect with our spiritual community.
            </p>
            <div className="text-xs text-gray-500">
              Join 100+ devotees • Discover 150+ temples
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}