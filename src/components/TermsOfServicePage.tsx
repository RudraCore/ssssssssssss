import { FileText, Users, Shield, AlertTriangle, Scale, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import exampleImage from 'figma:asset/e22a27677b188cec28066782b71035e19f3b954b.png';

const keyTerms = [
  {
    icon: Users,
    title: "User Responsibilities",
    description: "Respectful use of community features and accurate information sharing"
  },
  {
    icon: Shield,
    title: "Content Guidelines",
    description: "Appropriate content standards for posts, reviews, and discussions"
  },
  {
    icon: Scale,
    title: "Intellectual Property",
    description: "Respect for copyrights, trademarks, and other intellectual property rights"
  },
  {
    icon: AlertTriangle,
    title: "Prohibited Activities",
    description: "Clear guidelines on what activities are not permitted on our platform"
  }
];

export function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-700 to-gray-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <img src={exampleImage} alt="Temple Sanathan" className="w-8 h-8 object-contain filter brightness-0 invert" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Terms of Service</h1>
              <p className="text-slate-200 mt-2">Terms and conditions for using Temple Sanathan</p>
            </div>
          </div>
          <div className="text-slate-300 text-sm">
            Last updated: January 1, 2025
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Key terms overview */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {keyTerms.map((term, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                    <term.icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">{term.title}</h3>
                    <p className="text-sm text-gray-600">{term.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Alert className="mb-8">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            By downloading, installing, or using Temple Sanathan, you agree to be bound by these Terms of Service. 
            If you do not agree to these terms, please do not use our services.
          </AlertDescription>
        </Alert>

        {/* Terms content */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-slate-600" />
                Acceptance of Terms
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p className="text-gray-700 mb-4">
                These Terms of Service ("Terms") govern your use of Temple Sanathan mobile application and related services 
                (collectively, the "Service") operated by the Temple Sanathan team ("we," "us," or "our").
              </p>
              <p className="text-gray-700">
                By accessing or using our Service, you agree to be bound by these Terms. These Terms apply to all visitors, 
                users, and others who access or use the Service. If you disagree with any part of these Terms, 
                then you may not access the Service.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Description of Service</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p className="text-gray-700 mb-4">Temple Sanathan provides:</p>
              <ul className="space-y-2 text-gray-700">
                <li>• A comprehensive database of 150+ temples in Telangana and Andhra Pradesh</li>
                <li>• Festival calendars and celebration information</li>
                <li>• Devotional stories and cultural content</li>
                <li>• Community features for user interaction and experience sharing</li>
                <li>• Temple reviews, ratings, and visitor information</li>
                <li>• Navigation and contact details for temples</li>
              </ul>
              <p className="text-gray-600 mt-4 text-sm">
                The Service is provided "as is" and we reserve the right to modify or discontinue any aspect 
                of the Service at any time with or without notice.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>User Accounts and Eligibility</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p className="text-gray-700 mb-4">To access certain features of the Service, you may be required to create an account. When you create an account, you agree to:</p>
              <ul className="space-y-2 text-gray-700">
                <li>• Provide accurate, current, and complete information</li>
                <li>• Maintain and promptly update your account information</li>
                <li>• Maintain the security of your account credentials</li>
                <li>• Accept responsibility for all activities under your account</li>
                <li>• Notify us immediately of any unauthorized use of your account</li>
              </ul>
              <p className="text-gray-700 mt-4">
                You must be at least 13 years old to use the Service. If you are under 18, you represent that you have 
                your parent or guardian's permission to use the Service.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-slate-600" />
                User Content and Community Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p className="text-gray-700 mb-4">Our Service allows you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material ("Content"). You are responsible for Content that you post to the Service.</p>
              
              <h4 className="font-semibold text-gray-800 mb-3">Content Guidelines:</h4>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li>• Content must be respectful of all religious beliefs and practices</li>
                <li>• No offensive, discriminatory, or hateful content</li>
                <li>• Accurate information about temples, festivals, and spiritual practices</li>
                <li>• No spam, promotional content, or commercial solicitation</li>
                <li>• Respect for other users' privacy and personal information</li>
                <li>• Original content or properly attributed shared content</li>
              </ul>

              <h4 className="font-semibold text-gray-800 mb-3">Prohibited Content:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Content that violates any laws or regulations</li>
                <li>• Harassment, threats, or intimidation of other users</li>
                <li>• False or misleading information about temples or events</li>
                <li>• Content that infringes on intellectual property rights</li>
                <li>• Malicious code, viruses, or harmful software</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-slate-600" />
                Intellectual Property Rights
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p className="text-gray-700 mb-4">
                The Service and its original content, features, and functionality are and will remain the exclusive property 
                of Temple Sanathan and its licensors. The Service is protected by copyright, trademark, and other laws.
              </p>
              <p className="text-gray-700 mb-4">
                By posting Content to the Service, you grant us a worldwide, non-exclusive, royalty-free license to use, 
                reproduce, modify, and distribute your Content in connection with the Service.
              </p>
              <p className="text-gray-700">
                You retain ownership of your Content, but you represent and warrant that you own or have the necessary 
                rights to grant the above license.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Privacy and Data Protection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your 
                information when you use the Service. By using the Service, you consent to the collection and use 
                of information in accordance with our Privacy Policy.
              </p>
              <p className="text-gray-700">
                Please review our <a href="/privacy-policy" className="text-blue-600 hover:text-blue-700">Privacy Policy</a> to 
                understand our practices regarding your personal data.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Disclaimers and Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p className="text-gray-700 mb-4">
                The information provided by Temple Sanathan is for general informational purposes only. All information 
                on the Service is provided in good faith, but we make no representation or warranty of any kind regarding:
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li>• Accuracy, reliability, or completeness of temple information</li>
                <li>• Current temple timings, special events, or accessibility</li>
                <li>• Safety or security of visiting particular locations</li>
                <li>• Availability of services or facilities at temples</li>
              </ul>
              <p className="text-gray-600 text-sm">
                <strong>Important:</strong> Always verify temple timings, special requirements, and current status directly 
                with the temple before visiting. We are not responsible for any inconvenience caused by outdated or 
                incorrect information.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Termination</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                We may terminate or suspend your account and bar access to the Service immediately, without prior notice 
                or liability, for any reason, including but not limited to breach of these Terms.
              </p>
              <p className="text-gray-700">
                Upon termination, your right to use the Service will cease immediately. If you wish to terminate your 
                account, you may simply discontinue using the Service or contact us for account deletion.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Changes to Terms</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision 
                is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
              </p>
              <p className="text-gray-700">
                What constitutes a material change will be determined at our sole discretion. By continuing to access or 
                use our Service after those revisions become effective, you agree to be bound by the revised terms.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-slate-600" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-2 text-gray-700">
                <div><strong>Email:</strong> rudracore@gmail.com</div>
                <div><strong>Discord:</strong> <a href="https://discord.gg/eDBmRg7Vns" className="text-blue-600 hover:text-blue-700">Join our server</a></div>
                <div><strong>Instagram:</strong> <a href="https://www.instagram.com/rudracore_official" className="text-blue-600 hover:text-blue-700">@rudracore_official</a></div>
              </div>
              <p className="text-gray-600 text-sm mt-4">
                We will respond to all inquiries within 48 hours during business days.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}