'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, X, MapPin, Briefcase, GraduationCap, Loader2, Info } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'

export default function MatchPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [profiles, setProfiles] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [swipeDirection, setSwipeDirection] = useState(null)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated') {
      loadProfiles()
    }
  }, [status, router])

  const loadProfiles = async () => {
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page: 1,
          limit: 20,
        }),
      })

      const data = await response.json()
      if (response.ok) {
        setProfiles(data.profiles || [])
      }
    } catch (error) {
      toast.error('Error loading profiles')
    } finally {
      setLoading(false)
    }
  }

  const handleSwipe = async (direction) => {
    if (!session?.user?.id) return

    const currentProfile = profiles[currentIndex]
    setSwipeDirection(direction)

    if (direction === 'right') {
      // Send interest
      try {
        await fetch('/api/interests', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fromUserId: session.user.id,
            toProfileId: currentProfile.profileId,
            message: 'Interested via match swipe',
          }),
        })
        toast.success('Interest sent!')
      } catch (error) {
        toast.error('Failed to send interest')
      }
    }

    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1)
      setSwipeDirection(null)
    }, 300)
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-emerald-600" />
      </div>
    )
  }

  const currentProfile = profiles[currentIndex]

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
            <Link href="/dashboard">
              <Button variant="outline">Dashboard</Button>
            </Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Find Your Match</h1>
          <p className="text-gray-600">Swipe right if interested, left to pass</p>
        </div>

        {currentIndex >= profiles.length ? (
          <Card className="shadow-xl">
            <CardContent className="p-12 text-center">
              <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">No More Profiles</h2>
              <p className="text-gray-600 mb-6">You've seen all available profiles. Check back later for new matches!</p>
              <div className="flex gap-4 justify-center">
                <Link href="/dashboard">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">Go to Dashboard</Button>
                </Link>
                <Link href="/search">
                  <Button variant="outline">Browse Profiles</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="relative">
            <AnimatePresence>
              {currentProfile && (
                <motion.div
                  key={currentProfile.profileId}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ 
                    scale: 1, 
                    opacity: 1,
                    x: swipeDirection === 'right' ? 1000 : swipeDirection === 'left' ? -1000 : 0,
                    rotate: swipeDirection === 'right' ? 25 : swipeDirection === 'left' ? -25 : 0,
                  }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="shadow-2xl overflow-hidden">
                    <div className="aspect-[3/4] bg-gradient-to-br from-emerald-100 to-teal-100 relative">
                      {currentProfile.profileImage ? (
                        <img
                          src={currentProfile.profileImage}
                          alt={currentProfile.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Heart className="h-32 w-32 text-emerald-600" />
                        </div>
                      )}
                      
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      {/* Profile info overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h2 className="text-3xl font-bold mb-2">{currentProfile.name}, {currentProfile.age}</h2>
                        
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2" />
                            {currentProfile.city}, {currentProfile.country}
                          </div>
                          <div className="flex items-center">
                            <GraduationCap className="h-4 w-4 mr-2" />
                            {currentProfile.education}
                          </div>
                          <div className="flex items-center">
                            <Briefcase className="h-4 w-4 mr-2" />
                            {currentProfile.profession}
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <Badge className="bg-white/20 backdrop-blur-sm">{currentProfile.maritalStatus}</Badge>
                          {currentProfile.sect && (
                            <Badge className="bg-white/20 backdrop-blur-sm">{currentProfile.sect}</Badge>
                          )}
                        </div>
                      </div>

                      {/* View full profile button */}
                      <Link href={`/profile/${currentProfile.profileId}`}>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="absolute top-4 right-4"
                        >
                          <Info className="h-4 w-4 mr-1" />
                          View Full Profile
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action buttons */}
            <div className="flex justify-center gap-8 mt-8">
              <Button
                size="lg"
                variant="outline"
                className="w-20 h-20 rounded-full border-2 border-red-500 hover:bg-red-50"
                onClick={() => handleSwipe('left')}
              >
                <X className="h-10 w-10 text-red-500" />
              </Button>
              
              <Button
                size="lg"
                className="w-20 h-20 rounded-full bg-emerald-600 hover:bg-emerald-700"
                onClick={() => handleSwipe('right')}
              >
                <Heart className="h-10 w-10" />
              </Button>
            </div>

            {/* Progress indicator */}
            <div className="text-center mt-6 text-sm text-gray-600">
              {currentIndex + 1} / {profiles.length} profiles
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
