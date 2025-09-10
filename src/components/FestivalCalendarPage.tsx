import { useState } from "react";
import { Calendar, MapPin, Users, Clock, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import exampleImage from 'figma:asset/e22a27677b188cec28066782b71035e19f3b954b.png';

const festivalData = [
  {
    name: "Brahmotsavam",
    temple: "Tirumala Venkateswara Temple",
    location: "Tirupati, Andhra Pradesh",
    date: "March 15-23, 2025",
    duration: "9 days",
    significance: "Most important festival at Tirumala with elaborate processions",
    expectedVisitors: "1M+",
    category: "Annual Festival"
  },
  {
    name: "Sammakka Saralamma Jatara",
    temple: "Medaram",
    location: "Medaram, Telangana",
    date: "February 5-8, 2025",
    duration: "4 days",
    significance: "Largest tribal festival in Asia",
    expectedVisitors: "1.5M+",
    category: "Tribal Festival"
  },
  {
    name: "Maha Shivaratri",
    temple: "Srisailam Mallikarjuna Temple",
    location: "Srisailam, Andhra Pradesh",
    date: "February 26, 2025",
    duration: "1 day",
    significance: "Night-long vigil celebrating Lord Shiva",
    expectedVisitors: "500K+",
    category: "Religious Festival"
  },
  {
    name: "Vinayaka Chaturthi",
    temple: "Kanipakam Vinayaka Temple",
    location: "Kanipakam, Andhra Pradesh",
    date: "August 29, 2025",
    duration: "1 day",
    significance: "Celebrating Lord Ganesha's birthday",
    expectedVisitors: "200K+",
    category: "Religious Festival"
  },
  {
    name: "Dasara Celebrations",
    temple: "Kanaka Durga Temple",
    location: "Vijayawada, Andhra Pradesh",
    date: "September 29 - October 8, 2025",
    duration: "10 days",
    significance: "Celebrating Goddess Durga's victory over evil",
    expectedVisitors: "800K+",
    category: "Annual Festival"
  },
  {
    name: "Hanuman Jayanti",
    temple: "Kondagattu Anjaneya Temple",
    location: "Kondagattu, Telangana",
    date: "April 13, 2025",
    duration: "1 day",
    significance: "Celebrating Lord Hanuman's birth",
    expectedVisitors: "150K+",
    category: "Religious Festival"
  },
  {
    name: "Karthika Masam",
    temple: "Bhadrachalam Temple",
    location: "Bhadrachalam, Telangana",
    date: "November 1-30, 2025",
    duration: "30 days",
    significance: "Month-long devotional period with daily festivities",
    expectedVisitors: "300K+",
    category: "Seasonal Festival"
  },
  {
    name: "Sri Rama Navami",
    temple: "Bhadrachalam Temple",
    location: "Bhadrachalam, Telangana",
    date: "April 6, 2025",
    duration: "1 day",
    significance: "Celebrating Lord Rama's birth",
    expectedVisitors: "400K+",
    category: "Religious Festival"
  },
  {
    name: "Vaikunta Ekadashi",
    temple: "Tirumala Venkateswara Temple",
    location: "Tirupati, Andhra Pradesh",
    date: "January 11, 2025",
    duration: "1 day",
    significance: "Opening of Vaikunta Dwaram (heaven's gate)",
    expectedVisitors: "800K+",
    category: "Religious Festival"
  },
  {
    name: "Ugadi",
    temple: "Various Temples",
    location: "Telangana & Andhra Pradesh",
    date: "March 30, 2025",
    duration: "1 day",
    significance: "Telugu New Year celebrations",
    expectedVisitors: "2M+",
    category: "Cultural Festival"
  }
];

export function FestivalCalendarPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState("all");
  
  const categories = ["all", "Annual Festival", "Religious Festival", "Tribal Festival", "Cultural Festival", "Seasonal Festival"];
  const months = ["all", "January", "February", "March", "April", "August", "September", "October", "November"];
  
  const filteredFestivals = festivalData.filter(festival => {
    const matchesCategory = selectedCategory === "all" || festival.category === selectedCategory;
    const matchesMonth = selectedMonth === "all" || festival.date.includes(selectedMonth);
    return matchesCategory && matchesMonth;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <img src={exampleImage} alt="Temple Sanathan" className="w-8 h-8 object-contain filter brightness-0 invert" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Festival Calendar</h1>
              <p className="text-amber-100 mt-2">Discover upcoming festivals and celebrations</p>
            </div>
          </div>
          
          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mt-8">
            <div className="flex flex-wrap gap-2">
              <span className="text-amber-100 text-sm font-medium self-center mr-2">Category:</span>
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30 text-xs"
                >
                  {category === "all" ? "All" : category}
                </Button>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-2">
              <span className="text-amber-100 text-sm font-medium self-center mr-2">Month:</span>
              {months.map(month => (
                <Button
                  key={month}
                  variant={selectedMonth === month ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedMonth(month)}
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30 text-xs"
                >
                  {month === "all" ? "All" : month}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Festivals grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            {filteredFestivals.length} Festivals Found
          </h2>
          <div className="text-sm text-gray-600">
            2025 Festival Calendar
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFestivals.map((festival, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow border border-amber-100">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-3">
                  <CardTitle className="text-lg text-gray-800 leading-tight flex-1">
                    {festival.name}
                  </CardTitle>
                  <Badge className="bg-amber-100 text-amber-800 ml-2">
                    {festival.category}
                  </Badge>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-amber-600" />
                    <span>{festival.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-600" />
                    <span>{festival.temple}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-600" />
                    <span>{festival.expectedVisitors} expected visitors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-600" />
                    <span>{festival.duration}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                  {festival.significance}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    {festival.location}
                  </div>
                  <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredFestivals.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-medium text-gray-800 mb-2">No festivals found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more festivals</p>
          </div>
        )}

        {/* Upcoming highlights */}
        <div className="mt-16 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Upcoming Highlights</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Brahmotsavam 2025</h4>
              <p className="text-sm text-gray-600">The grandest celebration at Tirumala with 9 days of festivities</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Sammakka Saralamma Jatara</h4>
              <p className="text-sm text-gray-600">Asia's largest tribal festival with 1.5M+ devotees</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Year-round Celebrations</h4>
              <p className="text-sm text-gray-600">Join millions in celebrating our rich spiritual heritage</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}