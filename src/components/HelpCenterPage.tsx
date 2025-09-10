import { useState } from "react";
import { Search, HelpCircle, Book, MessageCircle, Phone, Mail, Clock, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import exampleImage from 'figma:asset/e22a27677b188cec28066782b71035e19f3b954b.png';

const faqData = [
  {
    category: "Getting Started",
    questions: [
      {
        question: "How do I download the Temple Sanathan app?",
        answer: "You can download the Temple Sanathan app by clicking on the Windows .exe or Mobile .apk download buttons on our homepage. The Windows version works on all Windows 10+ systems, while the mobile .apk is compatible with Android devices."
      },
      {
        question: "Is the app free to use?",
        answer: "Yes, Temple Sanathan is completely free to use. We believe spiritual knowledge and temple information should be accessible to everyone. There are no hidden charges or premium features."
      },
      {
        question: "Do I need to create an account?",
        answer: "While you can browse temple information without an account, creating one allows you to save favorite temples, participate in the community, and receive personalized festival notifications."
      }
    ]
  },
  {
    category: "Temple Information",
    questions: [
      {
        question: "How many temples are included in the app?",
        answer: "Our database includes 150+ temples across Telangana and Andhra Pradesh. We regularly update our database with new temples and detailed information about existing ones."
      },
      {
        question: "How accurate is the temple information?",
        answer: "We verify all temple information through multiple sources including official temple websites, local authorities, and community feedback. Our team regularly updates timings, special events, and contact details."
      },
      {
        question: "Can I suggest a temple to be added?",
        answer: "Absolutely! We welcome suggestions from our community. You can submit temple information through our contact form, and our team will verify and add it to the database."
      }
    ]
  },
  {
    category: "Features",
    questions: [
      {
        question: "How does the festival calendar work?",
        answer: "Our festival calendar shows upcoming religious festivals and celebrations across different temples. You can filter by location, date, or festival type. Each entry includes details about significance, expected crowd, and special arrangements."
      },
      {
        question: "What are devotional stories?",
        answer: "Devotional stories include temple legends, historical accounts, miracle stories, and user experiences. These stories help preserve cultural heritage and inspire spiritual growth."
      },
      {
        question: "How can I participate in the community?",
        answer: "Join our community by creating an account. You can share temple experiences, ask questions, provide tips to fellow devotees, and participate in discussions about festivals and traditions."
      }
    ]
  },
  {
    category: "Technical Support",
    questions: [
      {
        question: "The app is not working properly. What should I do?",
        answer: "First, try restarting the app. If issues persist, check if you have the latest version. For Windows users, ensure your system meets minimum requirements. Contact our support team if problems continue."
      },
      {
        question: "How do I update the app?",
        answer: "For Windows: Download the latest .exe file from our website. For Android: Download the latest .apk file. We recommend checking for updates monthly to get the latest temple information and features."
      },
      {
        question: "Can I use the app offline?",
        answer: "Basic temple information is available offline once downloaded. However, features like community posts, latest festival updates, and devotional stories require an internet connection."
      }
    ]
  }
];

const supportOptions = [
  {
    title: "Email Support",
    description: "Get help via email",
    contact: "rudracore@gmail.com",
    icon: Mail,
    responseTime: "24-48 hours"
  },
  {
    title: "Community Forum",
    description: "Ask the community",
    contact: "Join our Discord",
    icon: MessageCircle,
    responseTime: "Usually within hours"
  },
  {
    title: "Knowledge Base",
    description: "Browse our guides",
    contact: "Help Articles",
    icon: Book,
    responseTime: "Instant"
  }
];

export function HelpCenterPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  const categories = ["all", "Getting Started", "Temple Information", "Features", "Technical Support"];
  
  const filteredFAQs = faqData.filter(category => {
    const matchesCategory = selectedCategory === "all" || category.category === selectedCategory;
    const matchesSearch = searchTerm === "" || 
      category.questions.some(q => 
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <img src={exampleImage} alt="Temple Sanathan" className="w-8 h-8 object-contain filter brightness-0 invert" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Help Center</h1>
              <p className="text-blue-100 mt-2">Find answers to your questions and get support</p>
            </div>
          </div>
          
          {/* Search */}
          <div className="max-w-2xl mt-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search for help topics, features, or issues..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 bg-white/90 border-0 text-gray-800"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Support options */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {supportOptions.map((option, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <option.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{option.title}</CardTitle>
                    <p className="text-sm text-gray-600">{option.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-blue-600">{option.contact}</div>
                    <div className="text-sm text-gray-500">
                      <Clock className="w-3 h-3 inline mr-1" />
                      {option.responseTime}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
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
                    {category === "all" ? "All Topics" : category}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              {filteredFAQs.map((category, categoryIndex) => (
                <Card key={categoryIndex}>
                  <CardHeader>
                    <CardTitle className="text-xl text-blue-600">{category.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions
                        .filter(q => 
                          searchTerm === "" || 
                          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          q.answer.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map((qa, qaIndex) => (
                        <AccordionItem key={qaIndex} value={`${categoryIndex}-${qaIndex}`}>
                          <AccordionTrigger className="text-left">
                            {qa.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-700 leading-relaxed">
                            {qa.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredFAQs.length === 0 && (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HelpCircle className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-medium text-gray-800 mb-2">No results found</h3>
                <p className="text-gray-600">Try adjusting your search terms or category filter</p>
              </div>
            )}

            {/* Contact support */}
            <div className="mt-12 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Still Need Help?</h3>
              <p className="text-gray-600 mb-6">
                Can't find what you're looking for? Our support team is here to help you with any questions about Temple Sanathan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Support
                </Button>
                <Button variant="outline">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Join Community
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}