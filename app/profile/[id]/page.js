'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Heart, MapPin, Briefcase, GraduationCap, User, Calendar, Ruler, Phone, Mail, ArrowLeft, Loader2, ThumbsUp } from 'lucide-react'
import { toast } from 'sonner'

export default function ProfileViewPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session } = useSession()
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState(null)
  const [interestMessage, setInterestMessage] = useState('')
  const [sendingInterest, setSendingInterest] = useState(false)

  useEffect(() => {
    loadProfile()
  }, [params.id])

  const loadProfile = async () => {
    try {
      const response = await fetch(`/api/profiles/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setProfile(data)
      } else {
        toast.error('Profile not found')
        router.push('/search')
      }
    } catch (error) {
      toast.error('Error loading profile')
    } finally {
      setLoading(false)
    }
  }

  const handleSendInterest = async () => {
    if (!session) {
      toast.error('Please login to send interest')
      router.push('/login')
      return
    }

    setSendingInterest(true)
    try {
      const response = await fetch('/api/interests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fromUserId: session.user.id,
          toProfileId: params.id,
          message: interestMessage,
        }),
      })

      if (response.ok) {
        toast.success('Interest sent successfully!')
        setInterestMessage('')
      } else {
        throw new Error('Failed to send interest')
      }
    } catch (error) {
      toast.error('Failed to send interest')
    } finally {
      setSendingInterest(false)
    }
  }

  const handleShortlist = async () => {
    if (!session) {
      toast.error('Please login to shortlist')
      router.push('/login')
      return
    }

    try {
      const response = await fetch('/api/shortlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: session.user.id,
          profileId: params.id,
        }),
      })

      if (response.ok) {
        toast.success('Added to shortlist!')
      } else {
        throw new Error('Failed to shortlist')
      }
    } catch (error) {
      toast.error('Failed to add to shortlist')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-emerald-600" />
      </div>
    )
  }

  if (!profile) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Image & Basic Info */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-48 h-48 flex-shrink-0">
                    {profile.profileImage ? (
                      <img
                        src={profile.profileImage}
                        alt={profile.name}
                        className="w-full h-full rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-full h-full rounded-lg bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
                        <User className="h-24 w-24 text-emerald-600" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h1 className="text-3xl font-bold mb-2">{profile.name}</h1>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary">{profile.age} years</Badge>
                      <Badge variant="secondary">{profile.maritalStatus}</Badge>
                      <Badge variant="secondary">{profile.gender}</Badge>
                    </div>

                    <div className="space-y-2 text-gray-700">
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
                      {profile.height && (
                        <div className="flex items-center">
                          <Ruler className="h-4 w-4 mr-2 text-emerald-600" />
                          {profile.height} cm
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* About Me */}
            {profile.aboutMe && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">About Me</h2>
                  <p className="text-gray-700 whitespace-pre-line">{profile.aboutMe}</p>
                </CardContent>
              </Card>
            )}

            {/* Personal Details */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Personal Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Age</p>
                    <p className="font-semibold">{profile.age} years</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Marital Status</p>
                    <p className="font-semibold">{profile.maritalStatus}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Religion</p>
                    <p className="font-semibold">{profile.religion || 'Islam'}</p>
                  </div>
                  {profile.sect && (
                    <div>
                      <p className="text-sm text-gray-600">Sect</p>
                      <p className="font-semibold">{profile.sect}</p>
                    </div>
                  )}
                  {profile.height && (
                    <div>
                      <p className="text-sm text-gray-600">Height</p>
                      <p className="font-semibold">{profile.height} cm</p>
                    </div>
                  )}
                  {profile.weight && (
                    <div>
                      <p className="text-sm text-gray-600">Weight</p>
                      <p className="font-semibold">{profile.weight} kg</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Family Information */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Family Information</h2>
                <div className="space-y-3">
                  {profile.fatherOccupation && (
                    <div>
                      <p className="text-sm text-gray-600">Father's Occupation</p>
                      <p className="font-semibold">{profile.fatherOccupation}</p>
                    </div>
                  )}
                  {profile.motherOccupation && (
                    <div>
                      <p className="text-sm text-gray-600">Mother's Occupation</p>
                      <p className="font-semibold">{profile.motherOccupation}</p>
                    </div>
                  )}
                  {profile.siblings && (
                    <div>
                      <p className="text-sm text-gray-600">Siblings</p>
                      <p className="font-semibold">{profile.siblings}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Partner Requirements */}
            {profile.partnerRequirements && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Looking For</h2>
                  <p className="text-gray-700 whitespace-pre-line">{profile.partnerRequirements}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar Actions */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6 space-y-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                      <Heart className="mr-2 h-4 w-4" />
                      Send Interest
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Send Interest</DialogTitle>
                      <DialogDescription>
                        Express your interest in this profile
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Textarea
                        placeholder="Write a message (optional)..."
                        value={interestMessage}
                        onChange={(e) => setInterestMessage(e.target.value)}
                        rows={4}
                      />
                      <Button
                        onClick={handleSendInterest}
                        className="w-full bg-emerald-600 hover:bg-emerald-700"
                        disabled={sendingInterest}
                      >
                        {sendingInterest ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          'Send Interest'
                        )}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <Button onClick={handleShortlist} variant="outline" className="w-full">
                  <ThumbsUp className="mr-2 h-4 w-4" />
                  Add to Shortlist
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Profile Stats</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Profile Views</span>
                    <span className="font-semibold">{profile.views || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Joined</span>
                    <span className="font-semibold">
                      {new Date(profile.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-emerald-50 border-emerald-200">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2 text-emerald-900">Need Help?</h3>
                <p className="text-sm text-emerald-800 mb-4">
                  Contact us on WhatsApp for assistance
                </p>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '923001234567'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="w-full border-emerald-600 text-emerald-700 hover:bg-emerald-100">
                    <Phone className="mr-2 h-4 w-4" />
                    Contact on WhatsApp
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
