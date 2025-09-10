import { Button } from "./ui/button";
import { Home } from "lucide-react";

export function BackToHome() {
  const handleBackToHome = () => {
    window.history.pushState(null, "", "/");
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="fixed top-6 left-6 z-50">
      <Button
        onClick={handleBackToHome}
        variant="outline"
        className="bg-white/90 backdrop-blur-sm border border-orange-200 text-orange-700 hover:bg-orange-50 hover:border-orange-300 shadow-lg"
      >
        <Home className="w-4 h-4 mr-2" />
        Back to Home
      </Button>
    </div>
  );
}