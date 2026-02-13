'use client'

import { createClient } from '@/lib/supabase/client'
import { useState } from 'react'

interface AddBookmarkProps {
  userId: string
}

export default function AddBookmark({ userId }: AddBookmarkProps) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')

    try {
      const { error } = await supabase
        .from('bookmarks')
        .insert([
          {
            url: url.trim(),
            title: title.trim(),
            user_id: userId,
          },
        ])

      if (error) throw error

      setMessage('✅ Bookmark added!')
      setUrl('')
      setTitle('')
      
      // Clear message after 2 seconds
      setTimeout(() => setMessage(''), 2000)
    } catch (error: any) {
      setMessage(`❌ Error: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          required
        />
      </div>
      <div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Bookmark title"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          required
        />
      </div>
      
      {message && (
        <div className={`p-2 text-sm rounded-md ${
          message.includes('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {message}
        </div>
      )}
      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {isLoading ? 'Adding...' : 'Add Bookmark'}
      </button>
    </form>
  )
}