# NikahLand - Islamic Matrimonial Platform

**Slogan:** "Nikah seekers, united by faith and purpose"

## 🌟 Project Overview

NikahLand is a comprehensive, production-ready Islamic matrimonial platform built with Next.js, featuring a modern tech stack and complete functionality for helping Muslims find their perfect match.

## 🚀 Features Implemented

### Core Features
- ✅ User Authentication (Email/Password, Google OAuth)
- ✅ Complete Profile Creation & Management
- ✅ Advanced Search & Filtering System
- ✅ Profile Browsing with Detailed Views
- ✅ Swipe-Based Match System (Tinder-style)
- ✅ Interest System (Send/Receive/Accept)
- ✅ Shortlist Functionality
- ✅ User Dashboard with Analytics
- ✅ Premium Subscription Plans (Stripe Integration)
- ✅ Payment Processing with Success/Failure Handling
- ✅ WhatsApp Integration for Admin Notifications
- ✅ Image Upload via Cloudinary
- ✅ Responsive Islamic-themed UI Design
- ✅ Admin Panel for User & Revenue Management

### Pages Implemented
1. **Homepage** - Hero section with quick search, features, how it works
2. **Login/Register** - Multi-option authentication
3. **Profile Creation** - Comprehensive form with image upload
4. **Search/Browse** - Advanced filtering and profile cards
5. **Profile View** - Detailed profile with interest/shortlist actions
6. **Dashboard** - User stats, profile overview, interests received
7. **Match/Swipe** - Tinder-style swipe interface
8. **Shortlist** - Saved profiles management
9. **Pricing** - Subscription plans with 6-month guarantee
10. **Payment Success** - Payment confirmation with polling
11. **How It Works** - Step-by-step guide
12. **Admin Panel** - Statistics and user management
13. **Contact** - Contact form and information
14. **Help Center** - FAQ and support
15. **Terms of Service** - Legal terms
16. **Privacy Policy** - Privacy information

## 🛠 Tech Stack

### Frontend
- **Framework:** Next.js 14.2.3 (App Router)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui + Radix UI
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Forms:** React Hook Form + Zod

### Backend
- **Runtime:** Node.js
- **API:** Next.js API Routes
- **Database:** MongoDB
- **Authentication:** NextAuth.js
- **Payment Processing:** Stripe
- **Image Storage:** Cloudinary
- **Password Hashing:** bcryptjs

### Integrations
- **Stripe** - Payment processing and subscriptions
- **Cloudinary** - Image hosting and transformation
- **Google OAuth** - Social authentication
- **WhatsApp** - Admin notifications

## 📁 Project Structure

```
/app
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/    # NextAuth configuration
│   │   └── [[...path]]/           # Main API routes
│   ├── admin/                     # Admin dashboard
│   ├── dashboard/                 # User dashboard
│   ├── login/                     # Login page
│   ├── register/                  # Registration page
│   ├── profile/
│   │   ├── create/               # Profile creation
│   │   └── [id]/                 # Profile view
│   ├── search/                    # Search/browse profiles
│   ├── match/                     # Swipe interface
│   ├── shortlist/                 # Shortlisted profiles
│   ├── pricing/                   # Subscription plans
│   ├── payment/success/           # Payment confirmation
│   ├── how-it-works/              # Guide page
│   ├── contact/                   # Contact page
│   ├── help/                      # Help center
│   ├── terms/                     # Terms of service
│   ├── privacy/                   # Privacy policy
│   ├── layout.js                  # Root layout
│   ├── page.js                    # Homepage
│   └── providers.js               # Context providers
├── components/ui/                 # Reusable UI components
├── lib/
│   ├── auth.js                    # Auth utilities
│   ├── db.js                      # Database connection
│   ├── mongodb.js                 # MongoDB adapter
│   ├── stripe.js                  # Stripe config
│   ├── cloudinary.js              # Cloudinary config
│   ├── countries.js               # Country/city data
│   └── utils/whatsapp.js          # WhatsApp utilities
├── store/                         # Zustand stores
├── .env                           # Environment variables
└── package.json                   # Dependencies
```

## 🔐 Environment Variables

Required environment variables in `.env`:

```env
# MongoDB
MONGO_URL=mongodb://localhost:27017
DB_NAME=nikahland_db
MONGODB_URI=mongodb://localhost:27017/nikahland_db

# Next.js
NEXT_PUBLIC_BASE_URL=https://your-domain.com

# NextAuth
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-secret-key
AUTH_TRUST_HOST=true

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Stripe
STRIPE_API_KEY=sk_test_emergent
STRIPE_PUBLISHABLE_KEY=pk_test_publishable

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# WhatsApp
ADMIN_WHATSAPP_NUMBER=+923001234567
```

## 🗄 Database Collections

### MongoDB Collections:
1. **users** - User accounts and credentials
2. **profiles** - Detailed user profiles
3. **interests** - Interest requests between users
4. **shortlists** - Saved/shortlisted profiles
5. **subscriptions** - Premium membership records
6. **payment_transactions** - Payment history
7. **sessions** - NextAuth sessions
8. **accounts** - OAuth accounts

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `GET/POST /api/auth/[...nextauth]` - NextAuth routes

### Profiles
- `POST /api/profiles` - Create/update profile
- `GET /api/profiles/user/:userId` - Get profile by user ID
- `GET /api/profiles/:profileId` - Get profile by profile ID

### Search
- `POST /api/search` - Search profiles with filters

### Interests
- `POST /api/interests` - Send interest
- `GET /api/interests/received/:userId` - Get received interests
- `GET /api/interests/sent/:userId` - Get sent interests
- `PATCH /api/interests/:id` - Update interest status

### Shortlist
- `POST /api/shortlist` - Add to shortlist
- `GET /api/shortlist/:userId` - Get shortlist
- `DELETE /api/shortlist` - Remove from shortlist

### Payments
- `POST /api/payments/checkout` - Create checkout session
- `GET /api/payments/status/:sessionId` - Check payment status
- `POST /api/webhook/stripe` - Stripe webhook handler

### Subscriptions
- `GET /api/subscriptions/user/:userId` - Get user subscription

### Admin
- `GET /api/admin/stats` - Platform statistics
- `GET /api/admin/profiles` - All profiles

### Cloudinary
- `GET /api/cloudinary/signature` - Get upload signature

## 🎨 Design System

### Colors
- **Primary:** Emerald/Teal gradient
- **Background:** White with soft emerald gradients
- **Text:** Gray scale for hierarchy

### Typography
- **Headers:** Inter (Latin) + Amiri (Arabic)
- **Body:** Inter

### Components
- All components use shadcn/ui for consistency
- Responsive design with mobile-first approach
- Islamic-themed patterns and elements

## 💳 Subscription Plans

### Free Plan
- Basic profile creation
- Limited searches (10/day)
- View blurred photos
- Send interest to 5 profiles

### Premium Plan
- **Monthly:** $29.99/month
- **Yearly:** $299.99/year (save 17%)

**Premium Features:**
- Unlimited searches
- View all photos
- Unlimited interest sending
- See who viewed your profile
- Priority support
- Advanced filters
- Featured profile
- Direct contact access
- 6-month marriage guarantee

## 🎯 6-Month Guarantee

Premium members who actively use the platform and don't find a match within 6 months can request a 50% refund within 30 days of their 6-month anniversary.

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17+
- MongoDB 4.4+
- Yarn package manager

### Installation

1. Install dependencies:
```bash
yarn install
```

2. Set up environment variables in `.env`

3. Start the development server:
```bash
yarn dev
```

4. Access the application:
- Frontend: http://localhost:3000
- API: http://localhost:3000/api

## 📱 Features by User Type

### Free Users
- Create profile
- Browse limited profiles
- Send limited interests
- Basic search filters

### Premium Users
- All free features
- Unlimited browsing
- Unlimited interests
- Advanced search
- View all photos
- Profile analytics
- Direct contact info
- Featured profile boost

### Admin Users
- View all profiles
- Platform statistics
- User management
- Revenue tracking
- Settings management

## 🔒 Security Features

- Password hashing with bcryptjs
- Secure session management with NextAuth
- HTTPS enforced in production
- CORS configuration
- Input validation with Zod
- SQL injection prevention (NoSQL)
- XSS protection
- CSRF protection

## 📊 Key Metrics

The platform tracks:
- Total users
- Total profiles
- Profile views
- Interests sent/received
- Active subscriptions
- Revenue
- Match success rate

## 🌍 Supported Countries

Pakistan, India, USA, UK, Canada, UAE, Australia, Saudi Arabia, Singapore, Malaysia, Kuwait

### Pakistan Cities
Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, and more

## 🤝 Support

- **Email:** info@nikahland.com
- **Phone:** +92 300 1234567
- **WhatsApp:** Available 24/7
- **Help Center:** /help

## 📄 Legal

- Terms of Service: /terms
- Privacy Policy: /privacy
- Refund Policy: Included in Terms

## 🎉 Future Enhancements (Not Implemented)

- Phone OTP authentication (requires Twilio)
- Multi-language support (Urdu, Arabic, Hindi, Malay)
- Islamic content section (articles, Hadith)
- Matchmaker registration system
- Wedding directory
- Course selling platform
- Affiliate program
- Mobile app (React Native/Flutter)
- Video call integration
- Advanced matchmaking algorithm
- AI-powered recommendations

## 👨‍💻 Development Notes

- Hot reload enabled for development
- Server runs on port 3000
- MongoDB on localhost:27017
- Stripe test mode enabled
- All external API calls use environment variables
- No hardcoded URLs or credentials

## 🐛 Known Limitations

1. Phone OTP not implemented (requires Twilio account)
2. Multi-language support is structural only
3. Islamic content section is placeholder
4. Matchmaker and affiliate systems not implemented
5. Course selling platform not implemented
6. Wedding directory not implemented

## 📝 Testing

To test the application:

1. **Register a new user** at /register
2. **Create a profile** at /profile/create
3. **Browse profiles** at /search
4. **Send interests** from profile pages
5. **View dashboard** at /dashboard
6. **Try swipe interface** at /match
7. **Test payments** at /pricing (use Stripe test cards)

### Stripe Test Cards
- Success: 4242 4242 4242 4242
- Decline: 4000 0000 0000 0002

## 🙏 Credits

Built with ❤️ for the Muslim community

---

© 2024 NikahLand. All rights reserved.
