'use client'

import { useState, useEffect } from 'react'
import { useSession, signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Search, Users, Shield, Star, CheckCircle2, Globe, MapPin, Phone, Mail, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'
import { COUNTRIES, PAKISTAN_CITIES } from '@/lib/countries'

export default function HomePage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [searchParams, setSearchParams] = useState({
    gender: '',
    ageMin: '',
    ageMax: '',
    country: '',
    city: '',
  })

  const handleSearch = () => {
    const params = new URLSearchParams()
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value) params.append(key, value)
    })
    router.push(`/search?${params.toString()}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-teal-50">
      {/* Header/Navbar */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              NikahLand
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/search" className="text-gray-700 hover:text-emerald-600 transition">
              Browse Profiles
            </Link>
            <Link href="/how-it-works" className="text-gray-700 hover:text-emerald-600 transition">
              How It Works
            </Link>
            <Link href="/pricing" className="text-gray-700 hover:text-emerald-600 transition">
              Pricing
            </Link>
            {session ? (
              <>
                <Link href="/dashboard" className="text-gray-700 hover:text-emerald-600 transition">
                  Dashboard
                </Link>
                <Link href="/profile">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    My Profile
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline">Login</Button>
                </Link>
                <Link href="/register">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    Sign Up Free
                  </Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('/patterns/islamic-pattern.svg')] opacity-5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Your Marriage, Our Promise
            </h1>
            <p className="text-xl md:text-2xl text-emerald-600 font-semibold mb-4">
              Free Registration + 6-Month Marriage Guarantee!
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Sign up now for free. If you don't find your match within 6 months, we'll refund you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/register">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8 py-6">
                  Register Free Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/search">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  Browse Profiles
                  <Search className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            {/* Quick Search */}
            <Card className="max-w-3xl mx-auto shadow-xl">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-center">Quick Search</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Select value={searchParams.gender} onValueChange={(value) => setSearchParams(prev => ({ ...prev, gender: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={searchParams.country} onValueChange={(value) => setSearchParams(prev => ({ ...prev, country: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Country" />
                    </SelectTrigger>
                    <SelectContent>
                      {COUNTRIES.map(country => (
                        <SelectItem key={country.code} value={country.name}>
                          {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Age Min"
                      value={searchParams.ageMin}
                      onChange={(e) => setSearchParams(prev => ({ ...prev, ageMin: e.target.value }))}
                    />
                    <Input
                      type="number"
                      placeholder="Age Max"
                      value={searchParams.ageMax}
                      onChange={(e) => setSearchParams(prev => ({ ...prev, ageMax: e.target.value }))}
                    />
                  </div>
                </div>
                <Button onClick={handleSearch} className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700">
                  <Search className="mr-2 h-4 w-4" />
                  Search Profiles
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose NikahLand?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: '100% Verified Profiles',
                description: 'All profiles are verified for authenticity and safety',
                color: 'text-blue-600'
              },
              {
                icon: Heart,
                title: 'Islamic Values',
                description: 'Platform built on Islamic principles and values',
                color: 'text-emerald-600'
              },
              {
                icon: Users,
                title: 'Thousands of Profiles',
                description: 'Large database of serious marriage seekers',
                color: 'text-purple-600'
              },
              {
                icon: Star,
                title: '6-Month Guarantee',
                description: 'Find your match or get refunded - our promise',
                color: 'text-amber-600'
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <feature.icon className={`h-12 w-12 mx-auto mb-4 ${feature.color}`} />
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How It Works
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                { step: 'A', title: 'Create Your Profile', description: 'Sign up for free and create a detailed profile with your information and preferences' },
                { step: 'B', title: 'Search & Browse', description: 'Use our advanced filters to find profiles that match your criteria' },
                { step: 'C', title: 'Express Interest', description: 'Send interest to profiles you like and wait for responses' },
                { step: 'D', title: 'Connect & Communicate', description: 'Once matched, connect directly and get to know each other' },
                { step: 'E', title: 'Meet & Marry', description: 'Arrange meetings with family involvement and move forward to nikah' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Cities - Pakistan */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Proposals by Cities - Pakistan
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {PAKISTAN_CITIES.slice(0, 10).map((city) => (
              <Link key={city} href={`/search?country=Pakistan&city=${city}`}>
                <Card className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <MapPin className="h-6 w-6 mx-auto mb-2 text-emerald-600" />
                    <h3 className="font-semibold">{city}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Countries */}
      <section className="py-20 bg-gradient-to-b from-teal-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Most Searched Countries
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {COUNTRIES.map((country) => (
              <Link key={country.code} href={`/search?country=${country.name}`}>
                <Card className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Globe className="h-6 w-6 mx-auto mb-2 text-emerald-600" />
                    <h3 className="font-semibold">{country.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Find Your Perfect Match?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of Muslims who have found their life partners through NikahLand
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 text-lg px-8 py-6">
                Register Free Now
              </Button>
            </Link>
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '923001234567'}`} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 text-lg px-8 py-6">
                <Phone className="mr-2 h-5 w-5" />
                Contact on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-6 w-6 text-emerald-400" />
                <span className="text-xl font-bold">NikahLand</span>
              </div>
              <p className="text-gray-400">
                Nikah seekers, united by faith and purpose
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/search" className="hover:text-emerald-400">Browse Profiles</Link></li>
                <li><Link href="/pricing" className="hover:text-emerald-400">Pricing</Link></li>
                <li><Link href="/how-it-works" className="hover:text-emerald-400">How It Works</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help" className="hover:text-emerald-400">Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-emerald-400">Contact Us</Link></li>
                <li><Link href="/terms" className="hover:text-emerald-400">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-emerald-400">Privacy Policy</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center"><Mail className="h-4 w-4 mr-2" /> info@nikahland.com</li>
                <li className="flex items-center"><Phone className="h-4 w-4 mr-2" /> +92 300 1234567</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 NikahLand. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
