import { useState } from "react";
import { Mail, MessageCircle, MapPin, Clock, Send, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import exampleImage from 'figma:asset/e22a27677b188cec28066782b71035e19f3b954b.png';

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us an email and we'll respond within 24 hours",
    contact: "rudracore@gmail.com",
    action: "mailto:rudracore@gmail.com"
  },
  {
    icon: MessageCircle,
    title: "Join Discord",
    description: "Connect with our community and get instant help",
    contact: "Discord Server",
    action: "https://discord.gg/eDBmRg7Vns"
  },
  {
    icon: MessageCircle,
    title: "Instagram",
    description: "Follow us for updates and behind-the-scenes content",
    contact: "@rudracore_official",
    action: "https://www.instagram.com/rudracore_official"
  }
];

const officeInfo = [
  {
    icon: MapPin,
    title: "Location",
    info: "Telangana & Andhra Pradesh, India"
  },
  {
    icon: Clock,
    title: "Response Time",
    info: "24-48 hours (Email)\nInstant (Discord)"
  },
  {
    icon: Mail,
    title: "Support Email",
    info: "rudracore@gmail.com"
  }
];

export function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    // You can add actual form submission logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <img src={exampleImage} alt="Temple Sanathan" className="w-8 h-8 object-contain filter brightness-0 invert" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Contact Us</h1>
              <p className="text-green-100 mt-2">We're here to help and answer any questions you might have</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact methods */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h2>
            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <method.icon className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 mb-1">{method.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{method.description}</p>
                        <a 
                          href={method.action}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-600 hover:text-green-700 font-medium text-sm"
                        >
                          {method.contact}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Office info */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Office Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {officeInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <info.icon className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-800">{info.title}</div>
                      <div className="text-sm text-gray-600 whitespace-pre-line">{info.info}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
                <p className="text-gray-600">Fill out the form below and we'll get back to you as soon as possible.</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select onValueChange={(value) => handleInputChange("category", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="technical">Technical Support</SelectItem>
                        <SelectItem value="temple">Temple Information</SelectItem>
                        <SelectItem value="feature">Feature Request</SelectItem>
                        <SelectItem value="bug">Bug Report</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                        <SelectItem value="partnership">Partnership</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                      placeholder="Brief description of your inquiry"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Please provide detailed information about your inquiry..."
                      className="min-h-[120px]"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* FAQ reference */}
            <Card className="mt-6">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-800 mb-2">Before you contact us...</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Check our <a href="/help-center" className="text-green-600 hover:text-green-700">Help Center</a> for answers 
                  to frequently asked questions. You might find the solution you're looking for right away!
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Visit Help Center
                  </Button>
                  <Button variant="outline" size="sm">
                    Join Community
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Response time info */}
        <div className="mt-12 bg-gradient-to-r from-green-100 to-teal-100 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">We Value Your Time</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Email Support</h4>
              <p className="text-sm text-gray-600">We respond to all emails within 24-48 hours during business days</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Community Support</h4>
              <p className="text-sm text-gray-600">Join our Discord for instant help from community members</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Quick Response</h4>
              <p className="text-sm text-gray-600">Urgent issues are prioritized and addressed first</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}