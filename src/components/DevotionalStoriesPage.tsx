import { useState } from "react";
import { Book, Clock, Heart, User, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import exampleImage from 'figma:asset/e22a27677b188cec28066782b71035e19f3b954b.png';

const storiesData = [
  {
    title: "The Miracle of Chilkur Balaji",
    category: "Temple Legends",
    deity: "Venkateswara",
    temple: "Chilkur Balaji Temple",
    readTime: "5 min read",
    author: "Devotee Experiences",
    excerpt: "How a small temple in Hyderabad became known as 'Visa Balaji' and helped thousands achieve their dreams of going abroad...",
    likes: 1247,
    content: "In the outskirts of Hyderabad stands a modest temple that has gained international recognition. The Chilkur Balaji Temple, affectionately known as 'Visa Balaji,' has become a beacon of hope for students and professionals seeking opportunities abroad. The temple's unique tradition of offering 11 prayers before requesting a wish and 108 prayers after fulfillment has created countless success stories. Devotees from across the globe visit this temple, and many return to fulfill their vows after achieving their dreams."
  },
  {
    title: "Sammakka and Saralamma: The Tribal Goddesses",
    category: "Folklore",
    deity: "Sammakka-Saralamma",
    temple: "Medaram",
    readTime: "8 min read",
    author: "Tribal Heritage",
    excerpt: "The inspiring story of two tribal women who became goddesses and how their sacrifice is celebrated in Asia's largest tribal festival...",
    likes: 892,
    content: "Long ago, in the forests of Telangana, lived two remarkable women - Sammakka and her daughter-in-law Saralamma. Their story of courage, sacrifice, and devotion to their people has transcended time. When their tribe faced oppression from a local ruler, these women led the resistance with unwavering determination. Their sacrifice for their people's welfare transformed them into revered deities. Today, the Sammakka Saralamma Jatara attracts over 10 million devotees, making it one of the largest religious gatherings in India."
  },
  {
    title: "The Self-Growing Ganesha of Kanipakam",
    category: "Miracles",
    deity: "Ganesha",
    temple: "Kanipakam Vinayaka Temple",
    readTime: "6 min read",
    author: "Ancient Mysteries",
    excerpt: "Discover the fascinating story of the Ganesha idol that continues to grow in size, baffling scientists and devotees alike...",
    likes: 1456,
    content: "In the village of Kanipakam stands one of India's most mysterious temples. The Ganesha idol here is believed to be continuously growing in size. Archaeological surveys conducted over decades have confirmed this phenomenon. The idol, which was once completely visible, now shows only the face and stomach above ground. Devotees believe that Lord Ganesha himself resides in this self-manifested idol, growing with the devotion of his followers."
  },
  {
    title: "The Eternal Flame of Jyotirlinga",
    category: "Sacred Traditions",
    deity: "Shiva",
    temple: "Srisailam Mallikarjuna Temple",
    readTime: "7 min read",
    author: "Spiritual Insights",
    excerpt: "The story behind one of the twelve Jyotirlingas and the eternal divine light that has been burning for centuries...",
    likes: 967,
    content: "Srisailam, nestled in the Nallamala Hills, houses one of the twelve sacred Jyotirlingas. Legend speaks of an eternal flame that appeared here, representing Lord Shiva's infinite cosmic energy. The temple's history dates back thousands of years, with mentions in ancient scriptures. Pilgrims believe that visiting this sacred site cleanses the soul and brings liberation. The temple's location amidst dense forests adds to its mystical aura, making it a perfect place for spiritual contemplation."
  },
  {
    title: "Ramappa Temple: Stone Poetry in Motion",
    category: "Architecture",
    deity: "Shiva",
    temple: "Ramappa Temple",
    readTime: "10 min read",
    author: "Heritage Stories",
    excerpt: "Explore the UNESCO World Heritage site that showcases the pinnacle of Kakatiya architecture and craftsmanship...",
    likes: 723,
    content: "The Ramappa Temple, built in 1213 CE, stands as a testament to the architectural genius of the Kakatiya dynasty. Named after its chief architect Ramappa, this temple is unique for its floating bricks that are lighter than water. The intricate carvings depict celestial dancers in various poses, each telling a story from Hindu mythology. The temple's pillars produce musical notes when struck, showcasing the scientific precision of ancient Indian architecture. Recently recognized as a UNESCO World Heritage Site, it continues to inspire architects and devotees alike."
  },
  {
    title: "The Divine Wedding at Tirumala",
    category: "Festivals",
    deity: "Venkateswara",
    temple: "Tirumala",
    readTime: "6 min read",
    author: "Festival Chronicles",
    excerpt: "The celestial love story of Lord Venkateswara and Goddess Padmavathi and how it's celebrated annually...",
    likes: 1834,
    content: "Every year, the hills of Tirumala come alive with the celebration of the divine wedding between Lord Venkateswara and Goddess Padmavathi. This celestial love story, rooted in the Puranas, speaks of the Lord's incarnation on earth to marry Padmavathi, who is considered an incarnation of Goddess Lakshmi. The Brahmotsavam festival reenacts various episodes from their divine romance, with elaborate processions and rituals that have been performed for over a thousand years."
  },
  {
    title: "The Wish-Fulfilling Tree of Basara",
    category: "Miracles",
    deity: "Saraswati",
    temple: "Basara Saraswati Temple",
    readTime: "5 min read",
    author: "Educational Miracles",
    excerpt: "How students from across India come to seek blessings from Goddess Saraswati for academic success...",
    likes: 1156,
    content: "The Basara Saraswati Temple in Telangana is one of the rare temples dedicated to Goddess Saraswati in South India. Students preparing for important examinations travel from far and wide to seek the goddess's blessings. The temple's unique tradition involves writing the first letter on rice grains, symbolizing the beginning of learning. Countless success stories of students achieving their academic goals after visiting this temple have made it a pilgrimage site for educational aspirations."
  },
  {
    title: "Thousand Pillars, Infinite Stories",
    category: "Architecture",
    deity: "Shiva",
    temple: "Thousand Pillar Temple",
    readTime: "9 min read",
    author: "Heritage Chronicler",
    excerpt: "Each pillar of this Kakatiya masterpiece tells a unique story of devotion, artistry, and ancient wisdom...",
    likes: 645,
    content: "The Thousand Pillar Temple in Warangal stands as a magnificent example of Kakatiya architecture. Built in 1163 CE, each of its intricately carved pillars tells a different story. The temple complex houses shrines for the Hindu trinity - Shiva, Vishnu, and Surya. The Nandi sculpture here is carved from a single block of black basalt and is considered one of the finest examples of animal sculpture in Indian art. The temple's star-shaped design and perforated stone windows demonstrate the advanced engineering skills of the Kakatiya artisans."
  }
];

export function DevotionalStoriesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  const categories = ["all", "Temple Legends", "Miracles", "Architecture", "Folklore", "Sacred Traditions", "Festivals"];
  
  const filteredStories = storiesData.filter(story => {
    const matchesSearch = story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         story.deity.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         story.temple.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || story.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <img src={exampleImage} alt="Temple Sanathan" className="w-8 h-8 object-contain filter brightness-0 invert" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Devotional Stories</h1>
              <p className="text-orange-100 mt-2">Sacred tales, legends, and spiritual experiences</p>
            </div>
          </div>
          
          {/* Search and filters */}
          <div className="flex flex-col lg:flex-row gap-4 mt-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search stories by title, deity, or temple..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 bg-white/90 border-0 text-gray-800"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30 text-xs"
                >
                  {category === "all" ? "All Categories" : category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stories grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            {filteredStories.length} Stories Found
          </h2>
          <div className="text-sm text-gray-600">
            Inspiring tales from our spiritual heritage
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStories.map((story, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow border border-orange-100">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-3">
                  <Badge className="bg-orange-100 text-orange-800">
                    {story.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Heart className="w-4 h-4" />
                    <span>{story.likes}</span>
                  </div>
                </div>
                
                <CardTitle className="text-lg text-gray-800 leading-tight mb-3">
                  {story.title}
                </CardTitle>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Book className="w-4 h-4 text-orange-600" />
                    <span>{story.temple}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span>{story.readTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-orange-600" />
                    <span>{story.author}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                  {story.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-orange-300 text-orange-700">
                    {story.deity}
                  </Badge>
                  <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white">
                    Read Story
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStories.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Book className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-medium text-gray-800 mb-2">No stories found</h3>
            <p className="text-gray-600">Try adjusting your search terms or category filter</p>
          </div>
        )}

        {/* Featured section */}
        <div className="mt-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Why Read Devotional Stories?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Spiritual Inspiration</h4>
              <p className="text-sm text-gray-600">Find motivation and guidance in ancient wisdom and modern miracles</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Book className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Cultural Heritage</h4>
              <p className="text-sm text-gray-600">Learn about the rich traditions and legends of our temples</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Community Sharing</h4>
              <p className="text-sm text-gray-600">Connect with fellow devotees through shared experiences</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}