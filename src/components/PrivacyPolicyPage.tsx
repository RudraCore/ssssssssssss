import { Shield, Eye, Lock, UserCheck, Database, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import exampleImage from 'figma:asset/e22a27677b188cec28066782b71035e19f3b954b.png';

const privacyPrinciples = [
  {
    icon: Shield,
    title: "Data Protection",
    description: "We implement industry-standard security measures to protect your personal information"
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "We clearly explain what data we collect and how we use it"
  },
  {
    icon: Lock,
    title: "Secure Storage",
    description: "Your data is encrypted and stored securely on protected servers"
  },
  {
    icon: UserCheck,
    title: "User Control",
    description: "You have full control over your data and can request deletion at any time"
  }
];

export function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <img src={exampleImage} alt="Temple Sanathan" className="w-8 h-8 object-contain filter brightness-0 invert" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Privacy Policy</h1>
              <p className="text-purple-100 mt-2">How we collect, use, and protect your information</p>
            </div>
          </div>
          <div className="text-purple-100 text-sm">
            Last updated: January 1, 2025
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Privacy principles */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {privacyPrinciples.map((principle, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <principle.icon className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">{principle.title}</h3>
                    <p className="text-sm text-gray-600">{principle.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Policy content */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5 text-purple-600" />
                Information We Collect
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <h4 className="font-semibold text-gray-800 mb-3">Information you provide to us:</h4>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li>• <strong>Account Information:</strong> Name, email address when you create an account</li>
                <li>• <strong>Profile Information:</strong> Location, preferences, and other optional profile details</li>
                <li>• <strong>Community Content:</strong> Posts, comments, reviews, and interactions in our community</li>
                <li>• <strong>Support Communications:</strong> Information provided when contacting support</li>
              </ul>

              <h4 className="font-semibold text-gray-800 mb-3">Information automatically collected:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Usage Data:</strong> How you interact with the app, features used, time spent</li>
                <li>• <strong>Device Information:</strong> Device type, operating system, app version</li>
                <li>• <strong>Location Data:</strong> Approximate location for temple recommendations (with permission)</li>
                <li>• <strong>Analytics Data:</strong> Anonymous usage patterns to improve our services</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-purple-600" />
                How We Use Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p className="text-gray-700 mb-4">We use the information we collect to:</p>
              <ul className="space-y-2 text-gray-700">
                <li>• Provide and maintain Temple Sanathan services</li>
                <li>• Personalize your experience with relevant temple and festival recommendations</li>
                <li>• Enable community features and facilitate user interactions</li>
                <li>• Send important updates about temple timings, festivals, and app features</li>
                <li>• Improve our services through analytics and user feedback</li>
                <li>• Provide customer support and respond to your inquiries</li>
                <li>• Ensure the security and integrity of our platform</li>
                <li>• Comply with legal obligations and protect our rights</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-purple-600" />
                Information Sharing and Disclosure
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p className="text-gray-700 mb-4">We do not sell, trade, or rent your personal information to third parties. We may share information in the following limited circumstances:</p>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>With your consent:</strong> When you explicitly agree to share information</li>
                <li>• <strong>Community content:</strong> Information you choose to share publicly in community features</li>
                <li>• <strong>Service providers:</strong> Trusted partners who help us operate our services (with strict confidentiality agreements)</li>
                <li>• <strong>Legal requirements:</strong> When required by law or to protect our rights and users' safety</li>
                <li>• <strong>Business transfers:</strong> In case of merger, acquisition, or sale of assets (with notice to users)</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-purple-600" />
                Data Security
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p className="text-gray-700 mb-4">We implement appropriate technical and organizational measures to protect your personal information:</p>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Encryption:</strong> Data is encrypted in transit and at rest</li>
                <li>• <strong>Access Controls:</strong> Limited access to personal data on a need-to-know basis</li>
                <li>• <strong>Regular Audits:</strong> Security practices are regularly reviewed and updated</li>
                <li>• <strong>Secure Infrastructure:</strong> Data is stored on secure, monitored servers</li>
                <li>• <strong>Incident Response:</strong> Procedures in place to respond to security incidents</li>
              </ul>
              <p className="text-gray-600 mt-4 text-sm">
                While we strive to protect your information, no method of transmission over the internet is 100% secure. 
                We cannot guarantee absolute security but are committed to protecting your data.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Your Rights and Choices</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p className="text-gray-700 mb-4">You have the following rights regarding your personal information:</p>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                <li>• <strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                <li>• <strong>Deletion:</strong> Request deletion of your personal information (subject to legal requirements)</li>
                <li>• <strong>Portability:</strong> Request your data in a portable format</li>
                <li>• <strong>Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
                <li>• <strong>Location:</strong> Disable location services in your device settings</li>
              </ul>
              <p className="text-gray-600 mt-4 text-sm">
                To exercise these rights, please contact us at rudracore@gmail.com. We will respond within 30 days.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Children's Privacy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                Temple Sanathan is intended for users of all ages. We do not knowingly collect personal information from children under 13 without parental consent. If you are a parent and believe your child has provided personal information to us, please contact us immediately.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Changes to This Policy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                We may update this privacy policy from time to time. When we do, we will:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Post the updated policy on this page</li>
                <li>• Update the "Last updated" date</li>
                <li>• Notify users of significant changes via email or app notification</li>
                <li>• Provide advance notice for material changes</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-purple-600" />
                Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                If you have any questions, concerns, or requests regarding this privacy policy or our data practices, please contact us:
              </p>
              <div className="space-y-2 text-gray-700">
                <div><strong>Email:</strong> rudracore@gmail.com</div>
                <div><strong>Discord:</strong> <a href="https://discord.gg/eDBmRg7Vns" className="text-purple-600 hover:text-purple-700">Join our server</a></div>
                <div><strong>Instagram:</strong> <a href="https://www.instagram.com/rudracore_official" className="text-purple-600 hover:text-purple-700">@rudracore_official</a></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}