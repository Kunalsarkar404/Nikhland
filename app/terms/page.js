import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Heart } from 'lucide-react'

export default function TermsPage() {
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
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        
        <Card className="mb-6">
          <CardContent className="p-8 prose max-w-none">
            <p className="text-gray-600 mb-6">Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="mb-4">
              By accessing and using NikahLand, you accept and agree to be bound by the terms and provision of this agreement.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">2. User Eligibility</h2>
            <p className="mb-4">
              You must be at least 18 years of age to use this service. By using NikahLand, you represent and warrant that you have the right, authority, and capacity to enter into this agreement.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">3. User Conduct</h2>
            <p className="mb-4">Users agree to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Provide accurate and truthful information</li>
              <li>Maintain the security of their account</li>
              <li>Not impersonate any person or entity</li>
              <li>Not upload inappropriate content</li>
              <li>Respect Islamic values and ethics</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">4. Premium Membership</h2>
            <p className="mb-4">
              Premium memberships are paid subscriptions that provide additional features. Payments are processed securely through Stripe. Subscriptions can be cancelled anytime.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">5. 6-Month Guarantee</h2>
            <p className="mb-4">
              Premium members who actively use the platform and do not find a suitable match within 6 months may request a 50% refund within 30 days of their 6-month anniversary. Terms and conditions apply.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">6. Refund Policy</h2>
            <p className="mb-4">
              Refunds are available within 30 days of purchase for premium memberships. The 6-month guarantee refund is 50% of the total amount paid. All refund requests must be submitted through our contact form.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">7. Content Ownership</h2>
            <p className="mb-4">
              Users retain ownership of the content they post. By posting content, users grant NikahLand a license to use, display, and distribute that content on the platform.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">8. Privacy</h2>
            <p className="mb-4">
              Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your information.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">9. Termination</h2>
            <p className="mb-4">
              We reserve the right to terminate or suspend access to our service immediately, without prior notice, for any reason, including breach of these Terms.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">10. Changes to Terms</h2>
            <p className="mb-4">
              We reserve the right to modify these terms at any time. Users will be notified of any changes via email or website notification.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">11. Contact Us</h2>
            <p className="mb-4">
              If you have any questions about these Terms, please contact us at info@nikahland.com
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
