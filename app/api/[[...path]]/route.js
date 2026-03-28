import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import Stripe from 'stripe'
import { generateSignature } from '@/lib/cloudinary'

const stripe = new Stripe(process.env.STRIPE_API_KEY, {
  apiVersion: '2023-10-16',
})

// MongoDB connection
let client
let db

async function connectToMongo() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL)
    await client.connect()
    db = client.db(process.env.DB_NAME)
  }
  return db
}

// Helper function to handle CORS
function handleCORS(response) {
  response.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  response.headers.set('Access-Control-Allow-Credentials', 'true')
  return response
}

// OPTIONS handler for CORS
export async function OPTIONS() {
  return handleCORS(new NextResponse(null, { status: 200 }))
}

// Route handler function
async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method

  try {
    const db = await connectToMongo()

    // Root endpoint
    if (route === '/' && method === 'GET') {
      return handleCORS(NextResponse.json({ message: "NikahLand API" }))
    }

    // ==================== USER REGISTRATION ====================
    if (route === '/auth/register' && method === 'POST') {
      const body = await request.json()
      const { email, password, name, gender } = body

      if (!email || !password || !name || !gender) {
        return handleCORS(NextResponse.json(
          { error: "All fields are required" },
          { status: 400 }
        ))
      }

      // Check if user exists
      const existingUser = await db.collection('users').findOne({
        email: email.toLowerCase()
      })

      if (existingUser) {
        return handleCORS(NextResponse.json(
          { error: "User already exists" },
          { status: 400 }
        ))
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10)
      const userId = uuidv4()

      // Create user
      const newUser = {
        userId,
        email: email.toLowerCase(),
        password: hashedPassword,
        name,
        gender,
        emailVerified: true,
        provider: 'credentials',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      await db.collection('users').insertOne(newUser)

      return handleCORS(NextResponse.json({
        success: true,
        user: {
          id: userId,
          email: newUser.email,
          name: newUser.name,
        }
      }))
    }

    // ==================== PROFILE CREATION/UPDATE ====================
    if (route === '/profiles' && method === 'POST') {
      const body = await request.json()
      const { userId, ...profileData } = body

      if (!userId) {
        return handleCORS(NextResponse.json(
          { error: "User ID is required" },
          { status: 400 }
        ))
      }

      // Check if profile already exists
      const existingProfile = await db.collection('profiles').findOne({ userId })

      const profileId = existingProfile?.profileId || uuidv4()
      const profile = {
        profileId,
        userId,
        ...profileData,
        updatedAt: new Date(),
        ...(existingProfile ? {} : { createdAt: new Date(), views: 0, likes: 0 })
      }

      if (existingProfile) {
        await db.collection('profiles').updateOne(
          { userId },
          { $set: profile }
        )
      } else {
        await db.collection('profiles').insertOne(profile)
      }

      return handleCORS(NextResponse.json({
        success: true,
        profile
      }))
    }

    // ==================== GET PROFILE BY USER ID ====================
    if (route.startsWith('/profiles/user/') && method === 'GET') {
      const userId = route.split('/').pop()
      const profile = await db.collection('profiles').findOne({ userId })

      if (!profile) {
        return handleCORS(NextResponse.json(
          { error: "Profile not found" },
          { status: 404 }
        ))
      }

      // Remove MongoDB _id
      const { _id, ...cleanProfile } = profile

      return handleCORS(NextResponse.json(cleanProfile))
    }

    // ==================== GET PROFILE BY PROFILE ID ====================
    if (route.startsWith('/profiles/') && !route.includes('/user/') && method === 'GET') {
      const profileId = route.split('/').pop()
      const profile = await db.collection('profiles').findOne({ profileId })

      if (!profile) {
        return handleCORS(NextResponse.json(
          { error: "Profile not found" },
          { status: 404 }
        ))
      }

      // Increment view count
      await db.collection('profiles').updateOne(
        { profileId },
        { $inc: { views: 1 } }
      )

      // Remove MongoDB _id and sensitive data
      const { _id, userId, ...cleanProfile } = profile

      return handleCORS(NextResponse.json(cleanProfile))
    }

    // ==================== SEARCH PROFILES ====================
    if (route === '/search' && method === 'POST') {
      const body = await request.json()
      const { 
        gender, 
        ageMin = 18, 
        ageMax = 60, 
        country, 
        city, 
        maritalStatus,
        education,
        profession,
        page = 1,
        limit = 20
      } = body

      const query = {}
      
      if (gender) query.gender = gender
      if (country) query.country = country
      if (city) query.city = city
      if (maritalStatus) query.maritalStatus = maritalStatus
      if (education) query.education = education
      if (profession) query.profession = profession
      if (ageMin || ageMax) {
        query.age = {}
        if (ageMin) query.age.$gte = parseInt(ageMin)
        if (ageMax) query.age.$lte = parseInt(ageMax)
      }

      const skip = (page - 1) * limit
      const profiles = await db.collection('profiles')
        .find(query)
        .skip(skip)
        .limit(limit)
        .toArray()

      const total = await db.collection('profiles').countDocuments(query)

      // Remove sensitive data
      const cleanProfiles = profiles.map(({ _id, userId, ...profile }) => profile)

      return handleCORS(NextResponse.json({
        profiles: cleanProfiles,
        total,
        page,
        totalPages: Math.ceil(total / limit)
      }))
    }

    // ==================== CLOUDINARY SIGNATURE ====================
    if (route === '/cloudinary/signature' && method === 'GET') {
      const signatureData = await generateSignature('nikahland/profiles')
      return handleCORS(NextResponse.json(signatureData))
    }

    // ==================== STRIPE CHECKOUT SESSION ====================
    if (route === '/payments/checkout' && method === 'POST') {
      const body = await request.json()
      const { userId, plan, origin } = body

      if (!userId || !plan || !origin) {
        return handleCORS(NextResponse.json(
          { error: "Missing required fields" },
          { status: 400 }
        ))
      }

      const plans = {
        monthly: {
          amount: 29.99,
          interval: 'month'
        },
        yearly: {
          amount: 299.99,
          interval: 'year'
        }
      }

      const selectedPlan = plans[plan]
      if (!selectedPlan) {
        return handleCORS(NextResponse.json(
          { error: "Invalid plan" },
          { status: 400 }
        ))
      }

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: `NikahLand Premium - ${selectedPlan.interval === 'month' ? 'Monthly' : 'Yearly'}`,
                description: 'Unlimited searches, view all photos, direct contact access',
              },
              unit_amount: Math.round(selectedPlan.amount * 100),
              recurring: {
                interval: selectedPlan.interval,
              },
            },
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/pricing`,
        client_reference_id: userId,
        metadata: {
          userId,
          plan,
        },
      })

      // Create payment transaction record
      await db.collection('payment_transactions').insertOne({
        transactionId: uuidv4(),
        sessionId: session.id,
        userId,
        plan,
        amount: selectedPlan.amount,
        currency: 'usd',
        status: 'pending',
        createdAt: new Date(),
      })

      return handleCORS(NextResponse.json({
        sessionId: session.id,
        url: session.url
      }))
    }

    // ==================== CHECK PAYMENT STATUS ====================
    if (route.startsWith('/payments/status/') && method === 'GET') {
      const sessionId = route.split('/').pop()
      
      const session = await stripe.checkout.sessions.retrieve(sessionId)
      const transaction = await db.collection('payment_transactions').findOne({ sessionId })

      if (session.payment_status === 'paid' && transaction?.status !== 'completed') {
        // Update transaction
        await db.collection('payment_transactions').updateOne(
          { sessionId },
          { 
            $set: { 
              status: 'completed',
              paymentStatus: 'paid',
              completedAt: new Date()
            }
          }
        )

        // Update user subscription
        const subscription = await stripe.subscriptions.retrieve(session.subscription)
        await db.collection('subscriptions').insertOne({
          subscriptionId: uuidv4(),
          userId: transaction.userId,
          stripeSubscriptionId: session.subscription,
          plan: transaction.plan,
          status: 'active',
          currentPeriodStart: new Date(subscription.current_period_start * 1000),
          currentPeriodEnd: new Date(subscription.current_period_end * 1000),
          createdAt: new Date(),
        })
      }

      return handleCORS(NextResponse.json({
        status: session.status,
        paymentStatus: session.payment_status,
        metadata: session.metadata
      }))
    }

    // ==================== STRIPE WEBHOOK ====================
    if (route === '/webhook/stripe' && method === 'POST') {
      const buf = await request.text()
      const sig = request.headers.get('stripe-signature')

      let event
      try {
        event = stripe.webhooks.constructEvent(
          buf,
          sig,
          process.env.STRIPE_WEBHOOK_SECRET || 'whsec_test'
        )
      } catch (err) {
        console.error('Webhook signature verification failed:', err)
        return handleCORS(NextResponse.json(
          { error: 'Invalid signature' },
          { status: 400 }
        ))
      }

      // Handle the event
      switch (event.type) {
        case 'checkout.session.completed':
          const session = event.data.object
          // Payment successful
          await db.collection('payment_transactions').updateOne(
            { sessionId: session.id },
            { $set: { status: 'completed', paymentStatus: 'paid' } }
          )
          break
        case 'customer.subscription.deleted':
          const subscription = event.data.object
          // Subscription cancelled
          await db.collection('subscriptions').updateOne(
            { stripeSubscriptionId: subscription.id },
            { $set: { status: 'cancelled', cancelledAt: new Date() } }
          )
          break
      }

      return handleCORS(NextResponse.json({ received: true }))
    }

    // ==================== GET USER SUBSCRIPTION ====================
    if (route.startsWith('/subscriptions/user/') && method === 'GET') {
      const userId = route.split('/').pop()
      
      const subscription = await db.collection('subscriptions').findOne({
        userId,
        status: 'active'
      })

      if (!subscription) {
        return handleCORS(NextResponse.json({
          plan: 'free',
          status: 'inactive'
        }))
      }

      const { _id, ...cleanSubscription } = subscription

      return handleCORS(NextResponse.json(cleanSubscription))
    }

    // ==================== SEND INTEREST ====================
    if (route === '/interests' && method === 'POST') {
      const body = await request.json()
      const { fromUserId, toProfileId, message } = body

      if (!fromUserId || !toProfileId) {
        return handleCORS(NextResponse.json(
          { error: "Missing required fields" },
          { status: 400 }
        ))
      }

      const interestId = uuidv4()
      const interest = {
        interestId,
        fromUserId,
        toProfileId,
        message: message || '',
        status: 'pending',
        createdAt: new Date(),
      }

      await db.collection('interests').insertOne(interest)

      return handleCORS(NextResponse.json({
        success: true,
        interest
      }))
    }

    // ==================== GET RECEIVED INTERESTS ====================
    if (route.startsWith('/interests/received/') && method === 'GET') {
      const userId = route.split('/').pop()
      
      const profile = await db.collection('profiles').findOne({ userId })
      if (!profile) {
        return handleCORS(NextResponse.json({ interests: [] }))
      }

      const interests = await db.collection('interests')
        .find({ toProfileId: profile.profileId })
        .sort({ createdAt: -1 })
        .toArray()

      const cleanInterests = interests.map(({ _id, ...interest }) => interest)

      return handleCORS(NextResponse.json({ interests: cleanInterests }))
    }

    // ==================== GET SENT INTERESTS ====================
    if (route.startsWith('/interests/sent/') && method === 'GET') {
      const userId = route.split('/').pop()
      
      const interests = await db.collection('interests')
        .find({ fromUserId: userId })
        .sort({ createdAt: -1 })
        .toArray()

      const cleanInterests = interests.map(({ _id, ...interest }) => interest)

      return handleCORS(NextResponse.json({ interests: cleanInterests }))
    }

    // ==================== UPDATE INTEREST STATUS ====================
    if (route.startsWith('/interests/') && method === 'PATCH') {
      const interestId = route.split('/')[2]
      const body = await request.json()
      const { status } = body

      if (!['accepted', 'rejected'].includes(status)) {
        return handleCORS(NextResponse.json(
          { error: "Invalid status" },
          { status: 400 }
        ))
      }

      await db.collection('interests').updateOne(
        { interestId },
        { $set: { status, updatedAt: new Date() } }
      )

      return handleCORS(NextResponse.json({ success: true }))
    }

    // ==================== SHORTLIST PROFILE ====================
    if (route === '/shortlist' && method === 'POST') {
      const body = await request.json()
      const { userId, profileId } = body

      if (!userId || !profileId) {
        return handleCORS(NextResponse.json(
          { error: "Missing required fields" },
          { status: 400 }
        ))
      }

      const shortlistId = uuidv4()
      const shortlist = {
        shortlistId,
        userId,
        profileId,
        createdAt: new Date(),
      }

      await db.collection('shortlists').insertOne(shortlist)

      return handleCORS(NextResponse.json({
        success: true,
        shortlist
      }))
    }

    // ==================== GET SHORTLISTED PROFILES ====================
    if (route.startsWith('/shortlist/') && method === 'GET') {
      const userId = route.split('/').pop()
      
      const shortlists = await db.collection('shortlists')
        .find({ userId })
        .sort({ createdAt: -1 })
        .toArray()

      const profileIds = shortlists.map(s => s.profileId)
      const profiles = await db.collection('profiles')
        .find({ profileId: { $in: profileIds } })
        .toArray()

      const cleanProfiles = profiles.map(({ _id, userId, ...profile }) => profile)

      return handleCORS(NextResponse.json({ profiles: cleanProfiles }))
    }

    // ==================== REMOVE FROM SHORTLIST ====================
    if (route === '/shortlist' && method === 'DELETE') {
      const body = await request.json()
      const { userId, profileId } = body

      await db.collection('shortlists').deleteOne({ userId, profileId })

      return handleCORS(NextResponse.json({ success: true }))
    }

    // ==================== ADMIN: GET ALL PROFILES ====================
    if (route === '/admin/profiles' && method === 'GET') {
      const profiles = await db.collection('profiles')
        .find({})
        .sort({ createdAt: -1 })
        .limit(100)
        .toArray()

      const cleanProfiles = profiles.map(({ _id, ...profile }) => profile)

      return handleCORS(NextResponse.json({ profiles: cleanProfiles }))
    }

    // ==================== ADMIN: GET STATISTICS ====================
    if (route === '/admin/stats' && method === 'GET') {
      const totalUsers = await db.collection('users').countDocuments()
      const totalProfiles = await db.collection('profiles').countDocuments()
      const totalSubscriptions = await db.collection('subscriptions').countDocuments({ status: 'active' })
      const totalRevenue = await db.collection('payment_transactions')
        .aggregate([
          { $match: { status: 'completed' } },
          { $group: { _id: null, total: { $sum: '$amount' } } }
        ])
        .toArray()

      return handleCORS(NextResponse.json({
        totalUsers,
        totalProfiles,
        totalSubscriptions,
        totalRevenue: totalRevenue[0]?.total || 0
      }))
    }

    // Route not found
    return handleCORS(NextResponse.json(
      { error: `Route ${route} not found` },
      { status: 404 }
    ))

  } catch (error) {
    console.error('API Error:', error)
    return handleCORS(NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    ))
  }
}

// Export all HTTP methods
export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute
