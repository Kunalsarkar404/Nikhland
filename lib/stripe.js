import Stripe from 'stripe'

if (!process.env.STRIPE_API_KEY) {
  throw new Error('STRIPE_API_KEY is not set in environment variables')
}

const stripe = new Stripe(process.env.STRIPE_API_KEY, {
  apiVersion: '2023-10-16',
})

export default stripe

// Subscription plans
export const SUBSCRIPTION_PLANS = {
  FREE: {
    name: 'Free',
    price: 0,
    features: [
      'Basic profile creation',
      'Limited searches (10 per day)',
      'View blurred photos',
      'Send interest to 5 profiles',
    ],
  },
  PREMIUM: {
    name: 'Premium',
    priceMonthly: 29.99,
    priceYearly: 299.99,
    features: [
      'Unlimited searches',
      'View all photos',
      'Unlimited interest sending',
      'See who viewed your profile',
      'Priority customer support',
      'Advanced filters',
      'Featured profile',
      'Direct contact access',
      '6-month marriage guarantee',
    ],
  },
}
