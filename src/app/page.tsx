import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import LoginButton from '@/components/LoginButton'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Smart Bookmark App
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Save and manage your bookmarks with real-time sync
        </p>
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md mx-auto">
          <h2 className="text-2xl font-semibold mb-6">Get Started</h2>
          <LoginButton />
          <p className="mt-4 text-sm text-gray-500">
            Sign in with your Google account to start saving bookmarks
          </p>
        </div>
      </div>
    </div>
  )
}