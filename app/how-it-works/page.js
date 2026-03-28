import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, UserPlus, Search, MessageSquare, Users, CheckCircle, Shield, Clock, Award } from 'lucide-react'

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              NikahLand
            </span>
          </Link>
          
          <nav className="flex items-center space-x-4">
            <Link href="/register">
              <Button className="bg-emerald-600 hover:bg-emerald-700">Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">How NikahLand Works</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your journey to finding the perfect match is simple, secure, and guided by Islamic values
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-12">
            {/* Step 1 */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <UserPlus className="h-8 w-8 text-emerald-600" />
                      <h2 className="text-2xl font-bold">Create Your Profile</h2>
                    </div>
                    <p className="text-gray-700 mb-4">
                      Sign up for free and create a detailed profile with your personal information, education, profession, and what you're looking for in a partner. Add photos and write about yourself to help others understand who you are.
                    </p>
                    <div className="bg-emerald-50 p-4 rounded-lg">
                      <p className="text-sm text-emerald-900">
                        <strong>Tip:</strong> Complete profiles get 5x more interest! Add all your details and at least one photo.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <Search className="h-8 w-8 text-emerald-600" />
                      <h2 className="text-2xl font-bold">Search & Browse</h2>
                    </div>
                    <p className="text-gray-700 mb-4">
                      Use our powerful search filters to find profiles that match your preferences. Filter by age, location, education, profession, and more. Browse through profiles and save your favorites to shortlist.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="bg-white border p-3 rounded">
                        <Shield className="h-5 w-5 text-emerald-600 mb-2" />
                        <p className="text-sm font-semibold">Verified Profiles</p>
                      </div>
                      <div className="bg-white border p-3 rounded">
                        <Clock className="h-5 w-5 text-emerald-600 mb-2" />
                        <p className="text-sm font-semibold">Updated Daily</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <Heart className="h-8 w-8 text-emerald-600" />
                      <h2 className="text-2xl font-bold">Express Interest</h2>
                    </div>
                    <p className="text-gray-700 mb-4">
                      Found someone interesting? Send them interest with a personalized message. If they're interested too, you'll be able to connect and communicate. You can also use our swipe feature for quick matching.
                    </p>
                    <div className="flex gap-4">
                      <div className="flex-1 bg-emerald-50 p-4 rounded-lg">
                        <p className="text-sm text-emerald-900">
                          <strong>Free Members:</strong> Send up to 5 interests per day
                        </p>
                      </div>
                      <div className="flex-1 bg-amber-50 p-4 rounded-lg">
                        <p className="text-sm text-amber-900">
                          <strong>Premium Members:</strong> Unlimited interests
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 4 */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                    4
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <MessageSquare className="h-8 w-8 text-emerald-600" />
                      <h2 className="text-2xl font-bold">Connect & Communicate</h2>
                    </div>
                    <p className="text-gray-700 mb-4">
                      Once your interest is accepted, you can view contact details and connect directly. We also send profile details to our admin via WhatsApp to facilitate meetings with family involvement.
                    </p>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-blue-900">
                        <strong>Note:</strong> We encourage family involvement in all communications to maintain Islamic values and traditions.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 5 */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                    5
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="h-8 w-8 text-emerald-600" />
                      <h2 className="text-2xl font-bold">Meet & Marry</h2>
                    </div>
                    <p className="text-gray-700 mb-4">
                      Arrange meetings in appropriate settings with family members present. Get to know each other while maintaining Islamic etiquette. When you're both ready, proceed with the nikah ceremony.
                    </p>
                    <div className="flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 rounded-lg">
                      <Award className="h-8 w-8 flex-shrink-0" />
                      <p className="text-sm">
                        <strong>6-Month Guarantee:</strong> If you don't find your match within 6 months, we'll refund 50% of your premium membership (T&C apply)
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose NikahLand?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">100% Verified</h3>
                <p className="text-gray-600">All profiles are verified for authenticity and safety</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Heart className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Islamic Values</h3>
                <p className="text-gray-600">Platform built on Islamic principles and values</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Award className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Success Guarantee</h3>
                <p className="text-gray-600">Find your match or get refunded - our promise</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Begin Your Journey?</h2>
          <p className="text-xl mb-8">Join thousands of Muslims who found their life partners through NikahLand</p>
          <Link href="/register">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
              Register Free Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
