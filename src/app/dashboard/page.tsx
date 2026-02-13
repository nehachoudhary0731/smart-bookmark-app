import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import AddBookmark from '@/components/AddBookmark'
import BookmarkList from '@/components/BookmarkList'

export default async function Dashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            My Bookmarks
          </h1>
          <p className="text-gray-600 mt-1">
            Welcome, {user.user_metadata?.full_name || user.email}
          </p>
        </div>
        <form action="/auth/signout" method="post">
          <button 
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
          >
            Sign out
          </button>
        </form>
      </div>
      
      {/* Add Bookmark Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Add New Bookmark</h2>
        <AddBookmark userId={user.id} />
      </div>
      
      {/* Bookmark List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Your Bookmarks</h2>
        <BookmarkList userId={user.id} />
      </div>
    </div>
  )
}