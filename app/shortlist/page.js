'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, MapPin, Briefcase, GraduationCap, Loader2, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

export default function ShortlistPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [profiles, setProfiles] = useState([])

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated') {
      loadShortlist()
    }
  }, [status, router])

  const loadShortlist = async () => {
    try {
      const response = await fetch(`/api/shortlist/${session.user.id}`)
      const data = await response.json()
      if (response.ok) {
        setProfiles(data.profiles || [])
      }
    } catch (error) {
      toast.error('Error loading shortlist')
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = async (profileId) => {
    try {
      const response = await fetch('/api/shortlist', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: session.user.id,
          profileId,
        }),
      })

      if (response.ok) {
        setProfiles(profiles.filter(p => p.profileId !== profileId))
        toast.success('Removed from shortlist')
      }
    } catch (error) {
      toast.error('Failed to remove')
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-emerald-600" />
      </div>
    )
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
          
          <nav className="flex items-center space-x-4">
            <Link href="/dashboard">
              <Button variant="outline">Dashboard</Button>
            </Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Shortlist</h1>
          <p className="text-gray-600">Profiles you've saved for later</p>
        </div>

        {profiles.length === 0 ? (
          <Card className="shadow-xl">
            <CardContent className="p-12 text-center">
              <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">No Shortlisted Profiles</h2>
              <p className="text-gray-600 mb-6">Start browsing profiles and add your favorites to shortlist</p>
              <Link href="/search">
                <Button className="bg-emerald-600 hover:bg-emerald-700">Browse Profiles</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profiles.map((profile) => (
              <Card key={profile.profileId} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-0">
                  <div className="aspect-square bg-gradient-to-br from-emerald-100 to-teal-100 relative">
                    {profile.profileImage ? (
                      <img
                        src={profile.profileImage}
                        alt={profile.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Heart className="h-24 w-24 text-emerald-600" />
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2">{profile.name}</h3>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-emerald-600" />
                        {profile.city}, {profile.country}
                      </div>
                      <div className="flex items-center">
                        <GraduationCap className="h-4 w-4 mr-2 text-emerald-600" />
                        {profile.education}
                      </div>
                      <div className="flex items-center">
                        <Briefcase className="h-4 w-4 mr-2 text-emerald-600" />
                        {profile.profession}
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Badge variant="secondary">{profile.age} years</Badge>
                      <Badge variant="secondary">{profile.maritalStatus}</Badge>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Link href={`/profile/${profile.profileId}`} className="flex-1">
                        <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                          View Profile
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleRemove(profile.profileId)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
