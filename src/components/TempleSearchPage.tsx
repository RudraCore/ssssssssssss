import { useState } from "react";
import { Search, MapPin, Clock, Star } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { DownloadAppModal } from "./DownloadAppModal";

// Temple data for Telangana and Andhra Pradesh
const templeData = {
  telangana: [
    { name: "Yadadri (Yadagirigutta) Temple", location: "Yadagirigutta", deity: "Narasimha", rating: 4.8 },
    { name: "Chilkur Balaji Temple", location: "Chilkur", deity: "Venkateswara", rating: 4.7, nickname: "Visa Balaji" },
    { name: "Bhadrachalam Sri Rama Temple", location: "Bhadrachalam", deity: "Rama", rating: 4.9 },
    { name: "Ramappa Temple", location: "Palampet", deity: "Shiva", rating: 4.9, heritage: "UNESCO World Heritage" },
    { name: "Thousand Pillar Temple", location: "Hanamakonda/Warangal", deity: "Shiva", rating: 4.8 },
    { name: "Kaleshwara Mukteswara Temple", location: "Kaleshwaram", deity: "Shiva", rating: 4.6 },
    { name: "Vemulawada Raja Rajeshwara Temple", location: "Vemulawada", deity: "Shiva", rating: 4.7 },
    { name: "Basara Sri Gnana Saraswati Temple", location: "Basar", deity: "Saraswati", rating: 4.8 },
    { name: "Kondagattu Anjaneya Swamy Temple", location: "Kondagattu", deity: "Hanuman", rating: 4.7 },
    { name: "Keesaragutta Ramalingeswara Temple", location: "Keesaragutta", deity: "Shiva", rating: 4.5 },
    { name: "Karmanghat Hanuman Temple", location: "Hyderabad/Karmanghat", deity: "Hanuman", rating: 4.6 },
    { name: "Birla Mandir", location: "Hyderabad", deity: "Venkateswara", rating: 4.7 },
    { name: "Birla Mandir", location: "Warangal", deity: "Venkateswara", rating: 4.6 },
    { name: "Komuravelli Mallikarjuna Swamy Temple", location: "Komuravelli", deity: "Shiva", rating: 4.5 },
    { name: "Chaya Someswara Temple", location: "Panagal/Nalgonda", deity: "Shiva", rating: 4.4 },
    { name: "Lakshmi Narasimha Temple", location: "Manyamkonda", deity: "Narasimha", rating: 4.5 },
    { name: "Sanghi Temple", location: "Sanghi/Hyderabad", deity: "Venkateswara", rating: 4.6 },
    { name: "Ranganathaswamy Temple", location: "Jiyaguda, Hyderabad", deity: "Vishnu", rating: 4.4 },
    { name: "Peddamma Thalli Temple", location: "Hyderabad", deity: "Peddamma", rating: 4.5 },
    { name: "Jagannath Temple", location: "Secunderabad", deity: "Jagannath", rating: 4.6 },
    { name: "Bhadrakali Temple", location: "Warangal", deity: "Kali", rating: 4.5 },
    { name: "Kulpakji Bhagwan Parshwanath", location: "Kolanupaka", deity: "Parshwanath", rating: 4.4, type: "Jain" },
    { name: "Pachala Someswara Temple", location: "Pachala", deity: "Shiva", rating: 4.3 },
    { name: "Gudem Gutta Satyanarayana Swamy Temple", location: "Gudem Gutta", deity: "Satyanarayana", rating: 4.4 },
    { name: "Medaram Jatara Site", location: "Medaram", deity: "Sammakka-Saralamma", rating: 4.7, type: "Tribal Shrine" }
  ],
  andhrapradesh: [
    { name: "Tirumala Venkateswara Temple", location: "Tirupati", deity: "Venkateswara", rating: 4.9 },
    { name: "Sri Padmavathi Ammavari Temple", location: "Tiruchanur/Tirupati", deity: "Padmavathi", rating: 4.8 },
    { name: "Srisailam Mallikarjuna Swamy Temple", location: "Srisailam", deity: "Shiva", rating: 4.9 },
    { name: "Kanaka Durga Temple", location: "Vijayawada", deity: "Durga", rating: 4.8 },
    { name: "Simhachalam Temple", location: "Visakhapatnam", deity: "Narasimha", rating: 4.8 },
    { name: "Srikalahasti Temple", location: "Srikalahasti", deity: "Shiva", rating: 4.8, specialty: "Rahu-Ketu Puja" },
    { name: "Kanipakam Vinayaka Temple", location: "Kanipakam", deity: "Ganesha", rating: 4.7 },
    { name: "Ahobilam Nava Narasimha Temples", location: "Ahobilam", deity: "Narasimha", rating: 4.8, type: "Temple Complex" },
    { name: "Yaganti Uma Maheswara Temple", location: "Yaganti", deity: "Shiva", rating: 4.6 },
    { name: "Dwaraka Tirumala", location: "Dwaraka Tirumala", deity: "Venkateswara", rating: 4.7, nickname: "Chinna Tirupati" },
    { name: "Annavaram Satyanarayana Swamy Temple", location: "Annavaram", deity: "Satyanarayana", rating: 4.7 },
    { name: "Kapila Theertham", location: "Tirupati area", deity: "Shiva", rating: 4.5 },
    { name: "Sri Vedanarayana Temple", location: "Nagalapuram", deity: "Vishnu", rating: 4.5 },
    { name: "Kotappakonda Temple", location: "Guntur district", deity: "Shiva", rating: 4.6, type: "Hill Shrine" },
    { name: "Mangalagiri Temple", location: "Mangalagiri", deity: "Narasimha", rating: 4.6 },
    { name: "Undavalli Narasimha Temple", location: "Vijayawada area", deity: "Narasimha", rating: 4.5, type: "Cave Temple" },
    { name: "Paritala Anjaneya Temple", location: "Vijayawada", deity: "Hanuman", rating: 4.6, feature: "Tallest Hanuman Statue" },
    { name: "Draksharamam Bhimeswara Temple", location: "Draksharamam", deity: "Shiva", rating: 4.7 },
    { name: "Amaravati Temple", location: "Amaravati", deity: "Shiva", rating: 4.5 },
    { name: "Srikurmam Vishnu Temple", location: "Srikakulam district", deity: "Vishnu", rating: 4.6 },
    { name: "Lepakshi Veerabhadra Swamy Temple", location: "Anantapur", deity: "Veerabhadra", rating: 4.8, heritage: "Vijayanagara Architecture" },
    { name: "Sri Kalyana Venkateswara Temple", location: "Narayanavanam", deity: "Venkateswara", rating: 4.6, type: "Wedding Temple" },
    { name: "Gudimallam Parasurameswara Temple", location: "Gudimallam", deity: "Shiva", rating: 4.5, heritage: "Ancient Temple" },
    { name: "Puttaparthi Prasanthi Nilayam", location: "Puttaparthi", deity: "Sai Baba", rating: 4.7, type: "Ashram" },
    { name: "Antarvedi Temple", location: "East Godavari", deity: "Lakshmi Narasimha", rating: 4.5 },
    { name: "Penchalakona Temple", location: "Nellore", deity: "Veerabhadra", rating: 4.4 }
  ]
};

export function TempleSearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [selectedTemple, setSelectedTemple] = useState<string | null>(null);

  const handleViewDetails = (templeName: string) => {
    setSelectedTemple(templeName);
    setDownloadModalOpen(true);
  };
  
  const allTemples = [
    ...templeData.telangana.map(temple => ({ ...temple, state: "Telangana" })),
    ...templeData.andhrapradesh.map(temple => ({ ...temple, state: "Andhra Pradesh" }))
  ];
  
  const filteredTemples = allTemples.filter(temple => {
    const matchesSearch = temple.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         temple.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         temple.deity.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState === "all" || temple.state.toLowerCase().includes(selectedState.toLowerCase());
    return matchesSearch && matchesState;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1730758505788-cf4b8269f789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW5kdSUyMHRlbXBsZSUyMGxvZ28lMjBpY29ufGVufDF8fHx8MTc1Njk5NDM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                alt="Temple Sanathan" 
                className="w-8 h-8 object-cover rounded-lg" 
              />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Temple Search</h1>
              <p className="text-orange-100 mt-2">Discover 150+ temples across Telangana and Andhra Pradesh</p>
            </div>
          </div>
          
          {/* Search and filters */}
          <div className="flex flex-col md:flex-row gap-4 mt-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search temples, locations, or deities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 bg-white/90 border-0 text-gray-800"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={selectedState === "all" ? "default" : "outline"}
                onClick={() => setSelectedState("all")}
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                All States
              </Button>
              <Button
                variant={selectedState === "telangana" ? "default" : "outline"}
                onClick={() => setSelectedState("telangana")}
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                Telangana
              </Button>
              <Button
                variant={selectedState === "andhra" ? "default" : "outline"}
                onClick={() => setSelectedState("andhra")}
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                Andhra Pradesh
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Temple grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Found {filteredTemples.length} temples
          </h2>
          <div className="text-sm text-gray-600">
            {templeData.telangana.length} in Telangana • {templeData.andhrapradesh.length} in Andhra Pradesh
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemples.map((temple, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow border border-orange-100">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2 text-gray-800 leading-tight">
                      {temple.name}
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>{temple.location}, {temple.state}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{temple.rating}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                    {temple.deity}
                  </Badge>
                  {temple.type && (
                    <Badge variant="outline" className="border-amber-300 text-amber-700">
                      {temple.type}
                    </Badge>
                  )}
                  {temple.heritage && (
                    <Badge className="bg-green-100 text-green-800">
                      {temple.heritage}
                    </Badge>
                  )}
                  {temple.nickname && (
                    <Badge variant="outline" className="border-blue-300 text-blue-700">
                      {temple.nickname}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                {(temple.specialty || temple.feature) && (
                  <p className="text-sm text-gray-600 mb-3">
                    {temple.specialty || temple.feature}
                  </p>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>Open daily</span>
                  </div>
                  <Button 
                    size="sm" 
                    className="bg-orange-600 hover:bg-orange-700 text-white"
                    onClick={() => handleViewDetails(temple.name)}
                  >
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTemples.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-medium text-gray-800 mb-2">No temples found</h3>
            <p className="text-gray-600">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>

      <DownloadAppModal 
        isOpen={downloadModalOpen}
        onClose={() => {
          setDownloadModalOpen(false);
          setSelectedTemple(null);
        }}
        templeName={selectedTemple || undefined}
      />
    </div>
  );
}