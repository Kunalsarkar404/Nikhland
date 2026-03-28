import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, HelpCircle, User, Search, MessageSquare, CreditCard, Shield } from 'lucide-react'

export default function HelpPage() {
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

      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Help Center</h1>
          <p className="text-xl text-gray-600">Find answers to common questions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <User className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Account Setup</h3>
              <p className="text-sm text-gray-600">Learn how to create and manage your profile</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <Search className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Finding Matches</h3>
              <p className="text-sm text-gray-600">Tips for searching and browsing profiles</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <MessageSquare className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Communication</h3>
              <p className="text-sm text-gray-600">How to express interest and connect</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <CreditCard className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Payments & Plans</h3>
              <p className="text-sm text-gray-600">Information about premium membership</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <Shield className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Safety & Privacy</h3>
              <p className="text-sm text-gray-600">Staying safe while finding your match</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <HelpCircle className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">General FAQs</h3>
              <p className="text-sm text-gray-600">Common questions and answers</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-3">How do I create a profile?</h3>
              <p className="text-gray-700">
                Click on "Register" in the top right corner, fill in your email, password, and gender. After signing up, you'll be directed to create your detailed profile with information about yourself and what you're looking for in a partner.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-3">Is NikahLand really free?</h3>
              <p className="text-gray-700">
                Yes! Basic registration and profile creation are completely free. You can browse profiles and send limited interests for free. Premium membership unlocks unlimited features including unlimited searches, viewing all photos, and direct contact access.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-3">How does the 6-month guarantee work?</h3>
              <p className="text-gray-700">
                Premium members who actively use the platform (logging in regularly, viewing profiles, sending interests) and don't find a suitable match within 6 months can request a 50% refund within 30 days of their 6-month anniversary. Contact us to initiate the refund process.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-3">How do I send interest to someone?</h3>
              <p className="text-gray-700">
                When viewing a profile, click the "Send Interest" button. You can add an optional personalized message. If the other person is interested too, you'll both be able to view contact details and connect directly.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-3">Can I upgrade or cancel my membership?</h3>
              <p className="text-gray-700">
                Yes, you can upgrade from free to premium anytime from your dashboard. Premium members can cancel their subscription anytime from their account settings. Cancellations are effective at the end of the current billing period.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-3">How is my privacy protected?</h3>
              <p className="text-gray-700">
                We take privacy seriously. Your personal information is never sold to third parties. Photos can be blurred until mutual interest is established (premium feature). All communications are private, and you control what information is visible on your profile.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-3">What payment methods do you accept?</h3>
              <p className="text-gray-700">
                We accept all major credit cards (Visa, MasterCard, American Express) and PayPal through our secure payment processor Stripe. All payments are encrypted and secure.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-3">How do I delete my account?</h3>
              <p className="text-gray-700">
                You can delete your account anytime from your account settings. Go to Settings → Account → Delete Account. Note that this action is permanent and cannot be undone.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-12 bg-emerald-50 border-emerald-200">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-gray-700 mb-6">
              Our support team is here to help you find your perfect match
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  Contact Us
                </Button>
              </Link>
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer">
                <Button variant="outline">
                  WhatsApp Support
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
