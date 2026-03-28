'use client'

import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, User, Eye, ThumbsUp, Mail, Settings, LogOut, Loader2, Plus } from 'lucide-react'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState(null)
  const [interests, setInterests] = useState([])
  const [subscription, setSubscription] = useState(null)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated') {
      loadDashboardData()
    }
  }, [status, router])

  const loadDashboardData = async () => {
    try {
      // Load profile
      const profileResponse = await fetch(`/api/profiles/user/${session.user.id}`)
      if (profileResponse.ok) {
        const profileData = await profileResponse.json()
        setProfile(profileData)
      }

      // Load received interests
      const interestsResponse = await fetch(`/api/interests/received/${session.user.id}`)
      if (interestsResponse.ok) {
        const interestsData = await interestsResponse.json()
        setInterests(interestsData.interests || [])
      }

      // Load subscription
      const subResponse = await fetch(`/api/subscriptions/user/${session.user.id}`)
      if (subResponse.ok) {
        const subData = await subResponse.json()
        setSubscription(subData)
      }
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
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
            <Link href="/search">
              <Button variant="outline">Browse Profiles</Button>
            </Link>
            <Button variant="ghost" onClick={() => signOut()}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome, {session?.user?.name}!</h1>
          <p className="text-gray-600">Manage your profile and find your perfect match</p>
        </div>

        {/* Subscription Status */}
        {subscription && subscription.status === 'active' ? (
          <Card className="mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">Premium Member</h3>
                  <p className="opacity-90">Active until {new Date(subscription.currentPeriodEnd).toLocaleDateString()}</p>
                </div>
                <Badge className="bg-white text-emerald-600">Active</Badge>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="mb-8 border-2 border-emerald-600">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">Upgrade to Premium</h3>
                  <p className="text-gray-600">Unlock unlimited searches and premium features</p>
                </div>
                <Link href="/pricing">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    View Plans
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Profile Views</p>
                  <p className="text-3xl font-bold">{profile?.views || 0}</p>
                </div>
                <Eye className="h-10 w-10 text-emerald-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Interests Received</p>
                  <p className="text-3xl font-bold">{interests.length}</p>
                </div>
                <ThumbsUp className="h-10 w-10 text-emerald-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Profile Likes</p>
                  <p className="text-3xl font-bold">{profile?.likes || 0}</p>
                </div>
                <Heart className="h-10 w-10 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
              <CardDescription>Manage your profile information</CardDescription>
            </CardHeader>
            <CardContent>
              {profile ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    {profile.profileImage ? (
                      <img
                        src={profile.profileImage}
                        alt={profile.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
                        <User className="h-10 w-10 text-emerald-600" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-xl font-semibold">{profile.name}</h3>
                      <p className="text-gray-600">{profile.age} years • {profile.city}, {profile.country}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p><span className="font-semibold">Education:</span> {profile.education}</p>
                    <p><span className="font-semibold">Profession:</span> {profile.profession}</p>
                    <p><span className="font-semibold">Marital Status:</span> {profile.maritalStatus}</p>
                  </div>

                  <div className="flex gap-2">
                    <Link href="/profile/create" className="flex-1">
                      <Button variant="outline" className="w-full">
                        <Settings className="mr-2 h-4 w-4" />
                        Edit Profile
                      </Button>
                    </Link>
                    <Link href={`/profile/${profile.profileId}`} className="flex-1">
                      <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                        <Eye className="mr-2 h-4 w-4" />
                        View Public Profile
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <User className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">You haven't created your profile yet</p>
                  <Link href="/profile/create">
                    <Button className="bg-emerald-600 hover:bg-emerald-700">
                      <Plus className="mr-2 h-4 w-4" />
                      Create Profile
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Interests */}
          <Card>
            <CardHeader>
              <CardTitle>Interests Received</CardTitle>
              <CardDescription>People who are interested in your profile</CardDescription>
            </CardHeader>
            <CardContent>
              {interests.length > 0 ? (
                <div className="space-y-4">
                  {interests.slice(0, 5).map((interest) => (
                    <div key={interest.interestId} className="flex items-center justify-between border-b pb-4">
                      <div>
                        <p className="font-semibold">New Interest</p>
                        <p className="text-sm text-gray-600">
                          {new Date(interest.createdAt).toLocaleDateString()}
                        </p>
                        {interest.message && (
                          <p className="text-sm text-gray-700 mt-1 italic">"{interest.message}"</p>
                        )}
                      </div>
                      <Badge variant={interest.status === 'pending' ? 'secondary' : 'default'}>
                        {interest.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Mail className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No interests received yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/search">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <Heart className="h-10 w-10 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold">Find Matches</h3>
                <p className="text-sm text-gray-600">Search for your perfect match</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/shortlist">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <ThumbsUp className="h-10 w-10 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold">My Shortlist</h3>
                <p className="text-sm text-gray-600">View your shortlisted profiles</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/pricing">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <Settings className="h-10 w-10 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold">Upgrade Plan</h3>
                <p className="text-sm text-gray-600">Get premium features</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
