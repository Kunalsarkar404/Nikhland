import NextAuth from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import CredentialsProvider from 'next-auth/providers/credentials'
import { MongoDBAdapter } from '@next-auth/mongodb-adapter'
import clientPromise from '@/lib/mongodb'
import { getDatabase } from '@/lib/db'
import bcrypt from 'bcryptjs'

export const authOptions = {
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'test_client_id',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'test_client_secret',
      allowDangerousEmailAccountLinking: true,
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter your email and password')
        }

        try {
          const db = await getDatabase()
          const user = await db.collection('users').findOne({
            email: credentials.email.toLowerCase(),
          })

          if (!user || !user.password) {
            throw new Error('Invalid email or password')
          }

          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.password
          )

          if (!isPasswordValid) {
            throw new Error('Invalid email or password')
          }

          return {
            id: user.userId,
            email: user.email,
            name: user.name,
            image: user.image,
          }
        } catch (error) {
          console.error('Auth error:', error)
          throw error
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: '/login',
    signUp: '/register',
    error: '/login',
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id
        token.email = user.email
      }
      if (account?.provider === 'google') {
        // Check if profile exists for Google users
        const db = await getDatabase()
        const existingUser = await db.collection('users').findOne({ email: token.email })
        if (existingUser) {
          token.id = existingUser.userId
        }
      }
      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id
        session.user.email = token.email
      }
      return session
    },
    async signIn({ user, account, profile }) {
      if (account?.provider === 'google') {
        try {
          const db = await getDatabase()
          const existingUser = await db.collection('users').findOne({
            email: user.email.toLowerCase(),
          })

          if (!existingUser) {
            // Create new user for Google sign-in
            const { v4: uuidv4 } = await import('uuid')
            const userId = uuidv4()
            
            await db.collection('users').insertOne({
              userId,
              email: user.email.toLowerCase(),
              name: user.name,
              image: user.image,
              provider: 'google',
              emailVerified: true,
              createdAt: new Date(),
              updatedAt: new Date(),
            })
          }
          return true
        } catch (error) {
          console.error('Google sign-in error:', error)
          return false
        }
      }
      return true
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
