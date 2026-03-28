'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, Heart, Star } from 'lucide-react'
import { SUBSCRIPTION_PLANS } from '@/lib/stripe'

export default function PricingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')

  const handleSubscribe = async (plan) => {
    setLoading(true)
    setSelectedPlan(plan)

    try {
      const origin = window.location.origin
      
      const response = await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'guest', // Replace with actual user ID from session
          plan,
          origin,
        }),
      })

      const data = await response.json()
      
      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Checkout error:', error)
    } finally {
      setLoading(false)
    }
  }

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
        </div>
      </header>

      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600">
            Start free, upgrade anytime for premium features
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Free Plan */}
          <Card className="hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="text-2xl">Free</CardTitle>
              <CardDescription>Get started for free</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-gray-600">/forever</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                {SUBSCRIPTION_PLANS.FREE.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/register">
                <Button variant="outline" className="w-full">
                  Get Started Free
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Premium Monthly */}
          <Card className="hover:shadow-xl transition-shadow border-emerald-600 border-2 relative">
            <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-emerald-600">
              Most Popular
            </Badge>
            <CardHeader>
              <CardTitle className="text-2xl">Premium Monthly</CardTitle>
              <CardDescription>Best for short-term commitment</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">${SUBSCRIPTION_PLANS.PREMIUM.priceMonthly}</span>
                <span className="text-gray-600">/month</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                {SUBSCRIPTION_PLANS.PREMIUM.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full bg-emerald-600 hover:bg-emerald-700"
                onClick={() => handleSubscribe('monthly')}
                disabled={loading && selectedPlan === 'monthly'}
              >
                {loading && selectedPlan === 'monthly' ? 'Processing...' : 'Subscribe Monthly'}
              </Button>
            </CardContent>
          </Card>

          {/* Premium Yearly */}
          <Card className="hover:shadow-xl transition-shadow relative">
            <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-amber-600">
              <Star className="h-3 w-3 mr-1" />
              Best Value
            </Badge>
            <CardHeader>
              <CardTitle className="text-2xl">Premium Yearly</CardTitle>
              <CardDescription>Save 17% with annual billing</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">${SUBSCRIPTION_PLANS.PREMIUM.priceYearly}</span>
                <span className="text-gray-600">/year</span>
              </div>
              <p className="text-sm text-emerald-600 mt-2">
                Only ${(SUBSCRIPTION_PLANS.PREMIUM.priceYearly / 12).toFixed(2)}/month
              </p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                {SUBSCRIPTION_PLANS.PREMIUM.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full bg-amber-600 hover:bg-amber-700"
                onClick={() => handleSubscribe('yearly')}
                disabled={loading && selectedPlan === 'yearly'}
              >
                {loading && selectedPlan === 'yearly' ? 'Processing...' : 'Subscribe Yearly'}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Guarantee Section */}
        <Card className="max-w-4xl mx-auto mt-12 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              6-Month Marriage Guarantee
            </h2>
            <p className="text-lg mb-4">
              If you don't find your match within 6 months, we'll refund 50% of your payment within 30 days.
            </p>
            <p className="text-sm opacity-90">
              Terms and conditions apply. Refund is applicable for premium members who actively use the platform.
            </p>
          </CardContent>
        </Card>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Can I upgrade or downgrade my plan?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Yes, you can upgrade or downgrade your plan at any time from your dashboard.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What payment methods do you accept?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">We accept all major credit cards, debit cards, and PayPal through Stripe's secure payment processing.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">How does the 6-month guarantee work?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">If you actively use our platform and don't find a suitable match within 6 months, you can request a 50% refund within 30 days of your 6-month anniversary.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
