import { useState } from "react";
import { Users, MessageCircle, Heart, Share2, Plus, TrendingUp, Clock, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import exampleImage from 'figma:asset/e22a27677b188cec28066782b71035e19f3b954b.png';

const communityPosts = [
  {
    id: 1,
    user: {
      name: "Priya Sharma",
      avatar: "PS",
      location: "Hyderabad, Telangana",
      role: "Temple Volunteer"
    },
    content: "Just visited Chilkur Balaji temple today. The positive energy there is incredible! Offered my prayers for my brother's visa interview next week. The temple's serene atmosphere and the devotion of fellow visitors is truly inspiring. 🙏",
    temple: "Chilkur Balaji Temple",
    likes: 47,
    comments: 12,
    shares: 5,
    timestamp: "2 hours ago",
    category: "Experience"
  },
  {
    id: 2,
    user: {
      name: "Rajesh Kumar",
      avatar: "RK",
      location: "Tirupati, Andhra Pradesh",
      role: "Pilgrim Guide"
    },
    content: "For first-time visitors to Tirumala: Best time to visit is early morning (4-6 AM) for shorter queues. Carry valid ID and book accommodation in advance. The Vaikunta Queue system has been improved significantly! Feel free to ask any questions.",
    temple: "Tirumala Venkateswara Temple",
    likes: 123,
    comments: 28,
    shares: 45,
    timestamp: "5 hours ago",
    category: "Tips"
  },
  {
    id: 3,
    user: {
      name: "Lakshmi Devi",
      avatar: "LD",
      location: "Warangal, Telangana",
      role: "Cultural Enthusiast"
    },
    content: "The intricate carvings at Ramappa Temple left me speechless! Each pillar tells a different story. The way sunlight filters through the stone work is magical. UNESCO recognition is well deserved! 📸 Planning to share detailed photos soon.",
    temple: "Ramappa Temple",
    likes: 89,
    comments: 16,
    shares: 22,
    timestamp: "1 day ago",
    category: "Heritage"
  },
  {
    id: 4,
    user: {
      name: "Venkat Reddy",
      avatar: "VR",
      location: "Srisailam, Andhra Pradesh",
      role: "Devotee"
    },
    content: "Maha Shivaratri at Srisailam was an unforgettable experience! The night-long prayers, the chanting, and the collective devotion of thousands of pilgrims created an atmosphere I'll never forget. Om Namah Shivaya! 🕉️",
    temple: "Srisailam Mallikarjuna Temple",
    likes: 156,
    comments: 34,
    shares: 18,
    timestamp: "3 days ago",
    category: "Festival"
  },
  {
    id: 5,
    user: {
      name: "Anitha Reddy",
      avatar: "AR",
      location: "Vijayawada, Andhra Pradesh",
      role: "Community Moderator"
    },
    content: "Reminder: Dasara celebrations at Kanaka Durga Temple start next week! Let's coordinate rides and accommodation for our community members. I've created a group for better planning. Join if you're interested! 🎉",
    temple: "Kanaka Durga Temple",
    likes: 72,
    comments: 19,
    shares: 31,
    timestamp: "4 days ago",
    category: "Event"
  },
  {
    id: 6,
    user: {
      name: "Suresh Babu",
      avatar: "SB",
      location: "Basara, Telangana",
      role: "Student"
    },
    content: "Successfully cleared my engineering entrance exam! Special thanks to Basara Saraswati Temple and the blessings I received. Planning to visit again with my results to offer gratitude. Education truly is divine grace! 📚✨",
    temple: "Basara Saraswati Temple",
    likes: 201,
    comments: 45,
    shares: 67,
    timestamp: "1 week ago",
    category: "Success Story"
  }
];

const communityStats = [
  { label: "Active Members", value: "100+" },
  { label: "Posts This Month", value: "245" },
  { label: "Temples Covered", value: "150+" },
  { label: "Success Stories", value: "89" }
];

export function CommunityPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  const categories = ["all", "Experience", "Tips", "Heritage", "Festival", "Event", "Success Story"];
  
  const filteredPosts = communityPosts.filter(post => {
    return selectedCategory === "all" || post.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <img src={exampleImage} alt="Temple Sanathan" className="w-8 h-8 object-contain filter brightness-0 invert" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Community</h1>
              <p className="text-blue-100 mt-2">Connect, share, and learn with fellow devotees</p>
            </div>
          </div>
          
          {/* Community stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {communityStats.map((stat, index) => (
              <div key={index} className="bg-white/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-blue-100 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map(category => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="w-full justify-start"
                  >
                    {category === "all" ? "All Posts" : category}
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Community Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-600 space-y-3">
                <div className="flex items-start gap-2">
                  <Heart className="w-4 h-4 text-red-500 mt-0.5" />
                  <span>Share experiences with respect and kindness</span>
                </div>
                <div className="flex items-start gap-2">
                  <Share2 className="w-4 h-4 text-blue-500 mt-0.5" />
                  <span>Help fellow devotees with accurate information</span>
                </div>
                <div className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5" />
                  <span>Celebrate successes and support others</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            {/* Create post section */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <Avatar className="w-10 h-10 bg-blue-100">
                    <div className="w-full h-full flex items-center justify-center text-blue-600 font-medium">
                      You
                    </div>
                  </Avatar>
                  <Button variant="outline" className="flex-1 justify-start text-gray-500">
                    Share your temple experience or ask questions...
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Post
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Category filter */}
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-xl font-bold text-gray-800">Recent Posts</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  Trending
                </Button>
                <Button variant="outline" size="sm">
                  <Clock className="w-4 h-4 mr-1" />
                  Recent
                </Button>
              </div>
            </div>

            {/* Posts */}
            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500">
                          <div className="w-full h-full flex items-center justify-center text-white font-medium text-sm">
                            {post.user.avatar}
                          </div>
                        </Avatar>
                        <div>
                          <div className="font-medium text-gray-800">{post.user.name}</div>
                          <div className="text-sm text-gray-500">{post.user.location} • {post.user.role}</div>
                          <div className="text-xs text-gray-400">{post.timestamp}</div>
                        </div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">
                        {post.category}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="outline" className="border-orange-300 text-orange-700">
                        {post.temple}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-6">
                        <Button variant="ghost" size="sm" className="text-gray-500 hover:text-red-500">
                          <Heart className="w-4 h-4 mr-1" />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-500">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          {post.comments}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-500 hover:text-green-500">
                          <Share2 className="w-4 h-4 mr-1" />
                          {post.shares}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Join community CTA */}
            <div className="mt-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Join Our Growing Community</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Connect with 100+ devotees, share your spiritual journey, get travel tips, 
                and celebrate our rich temple heritage together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Users className="w-4 h-4 mr-2" />
                  Join Community
                </Button>
                <Button variant="outline">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Join Discord
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}