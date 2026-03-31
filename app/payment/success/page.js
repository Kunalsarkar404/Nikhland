'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Loader2, XCircle, Heart } from 'lucide-react'

function PaymentSuccessContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [status, setStatus] = useState('loading')
  const [sessionData, setSessionData] = useState(null)
  const sessionId = searchParams.get('session_id')

  useEffect(() => {
    if (sessionId) {
      checkPaymentStatus()
    } else {
      setStatus('error')
    }
  }, [sessionId])

  const checkPaymentStatus = async () => {
    try {
      const response = await fetch(`/api/payments/status/${sessionId}`)
      const data = await response.json()

      if (data.paymentStatus === 'paid') {
        setStatus('success')
        setSessionData(data)
      } else if (data.status === 'expired') {
        setStatus('expired')
      } else {
        // Poll again after 2 seconds
        setTimeout(checkPaymentStatus, 2000)
      }
    } catch (error) {
      setStatus('error')
    }
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center">
        <Card className="w-full max-w-md shadow-xl">
          <CardContent className="p-12 text-center">
            <Loader2 className="h-16 w-16 animate-spin text-emerald-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Processing Payment...</h2>
            <p className="text-gray-600">Please wait while we confirm your payment</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl">
          <CardContent className="p-12 text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-12 w-12 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-emerald-900">Payment Successful!</h2>
            <p className="text-gray-600 mb-8">
              Your premium subscription is now active. You can now enjoy all premium features!
            </p>

            <div className="space-y-3">
              <Link href="/dashboard">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  Go to Dashboard
                </Button>
              </Link>
              <Link href="/search">
                <Button variant="outline" className="w-full">
                  Start Searching
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardContent className="p-12 text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle className="h-12 w-12 text-red-600" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Payment {status === 'expired' ? 'Expired' : 'Failed'}</h2>
          <p className="text-gray-600 mb-8">
            {status === 'expired'
              ? 'Your payment session has expired. Please try again.'
              : 'There was an error processing your payment. Please try again.'}
          </p>

          <div className="space-y-3">
            <Link href="/pricing">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                Try Again
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" className="w-full">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  )
}
