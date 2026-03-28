import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Heart } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              NikahLand
            </span>
          </Link>
          <Link href="/"><Button variant="outline">Home</Button></Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        
        <Card className="mb-6">
          <CardContent className="p-8 prose max-w-none">
            <p className="text-gray-600 mb-6">Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
            <p className="mb-4">We collect information that you provide directly to us, including:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Personal information (name, email, phone number)</li>
              <li>Profile information (age, location, education, profession)</li>
              <li>Photos and images you upload</li>
              <li>Communication preferences</li>
              <li>Payment information (processed securely by Stripe)</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">2. How We Use Your Information</h2>
            <p className="mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Provide, maintain, and improve our services</li>
              <li>Create and manage your profile</li>
              <li>Match you with compatible profiles</li>
              <li>Process payments and transactions</li>
              <li>Send you updates and notifications</li>
              <li>Respond to your requests and support needs</li>
              <li>Ensure safety and prevent fraud</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">3. Information Sharing</h2>
            <p className="mb-4">
              We do not sell your personal information. We may share your information:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>With other users as part of your public profile</li>
              <li>With service providers who assist in our operations</li>
              <li>When required by law or to protect rights and safety</li>
              <li>In connection with a merger, sale, or acquisition</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">4. Data Security</h2>
            <p className="mb-4">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">5. Your Rights</h2>
            <p className="mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Delete your account and information</li>
              <li>Object to processing of your information</li>
              <li>Export your data</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">6. Cookies and Tracking</h2>
            <p className="mb-4">
              We use cookies and similar tracking technologies to track activity on our service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">7. Third-Party Services</h2>
            <p className="mb-4">
              We use third-party services including:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Stripe for payment processing</li>
              <li>Cloudinary for image hosting</li>
              <li>Google OAuth for authentication</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">8. Children's Privacy</h2>
            <p className="mb-4">
              Our service is not intended for anyone under the age of 18. We do not knowingly collect information from children under 18.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">9. Changes to Privacy Policy</h2>
            <p className="mb-4">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">10. Contact Us</h2>
            <p className="mb-4">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <ul className="list-none mb-4">
              <li>Email: privacy@nikahland.com</li>
              <li>Phone: +92 300 1234567</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
