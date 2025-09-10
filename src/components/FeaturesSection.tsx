import { Card, CardContent } from "./ui/card";
import { MapPin, Calendar, BookOpen, Users } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: MapPin,
      title: "Temple Search",
      description: "Discover temples near you with detailed information, photos, and directions. Find your spiritual sanctuary wherever you are.",
      gradient: "from-orange-500 to-amber-500"
    },
    {
      icon: Calendar,
      title: "Festival Calendar",
      description: "Stay updated with upcoming festivals, special occasions, and religious events. Never miss an important celebration.",
      gradient: "from-amber-500 to-yellow-500"
    },
    {
      icon: BookOpen,
      title: "Devotional Stories",
      description: "Read inspiring stories, scriptures, and teachings. Deepen your spiritual knowledge with our curated content.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Users,
      title: "Community",
      description: "Connect with fellow devotees, share experiences, and build meaningful spiritual relationships in your community.",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Powerful Features for Your
            <span className="block bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Spiritual Journey
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to explore temples, celebrate festivals, and connect with your spiritual community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-white to-orange-50/50">
                <CardContent className="p-8 text-center h-full flex flex-col">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-orange-700 transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed flex-grow">
                    {feature.description}
                  </p>
                  
                  <div className="mt-6 pt-4 border-t border-orange-100">
                    <div className="text-orange-600 text-sm font-medium group-hover:text-orange-700 transition-colors">
                      Learn More →
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional feature highlights */}
        <div className="mt-20 bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Join Our Growing Community
          </h3>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Temple Sanathan is a startup helping devotees connect with their spirituality and discover amazing temples and festivals across Telangana and Andhra Pradesh.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div>
              <div className="text-3xl font-bold mb-2">150+</div>
              <div className="text-sm opacity-90">Temples Listed</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">50+</div>
              <div className="text-sm opacity-90">Festivals Tracked</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">100+</div>
              <div className="text-sm opacity-90">Active Users</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}