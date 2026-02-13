# Smart Bookmark App

A modern bookmark manager built with Next.js 14, Supabase, and Tailwind CSS. Features Google OAuth authentication, real-time updates, and private bookmark collections.

## Live Demo
[Live on Vercel](your-vercel-url-here)

## Features

- ✅ Google OAuth Authentication (no email/password)
- ✅ Add bookmarks with URL and title
- ✅ Private bookmarks per user
- ✅ Real-time updates across tabs/windows
- ✅ Delete bookmarks
- ✅ Responsive design with Tailwind CSS
- ✅ Deployed on Vercel

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Authentication:** Supabase Auth (Google OAuth)
- **Database:** Supabase PostgreSQL
- **Realtime:** Supabase Realtime
- **Styling:** Tailwind CSS
- **Deployment:** Vercel

## Problems Encountered & Solutions

### 1. **Real-time Subscription Management**
**Problem:** Bookmarks were not updating in real-time when multiple tabs were open. The subscription would sometimes persist after component unmount.

**Solution:** Implemented proper cleanup in the useEffect hook by removing the Supabase Realtime channel on component unmount. Used the filter parameter to only listen to changes for the specific user's bookmarks.

### 2. **Supabase SSR with Next.js App Router**
**Problem:** The new Next.js App Router required a different approach for Supabase authentication compared to Pages Router. The old supabase-js client didn't work well with server components.

**Solution:** Used the official @supabase/ssr package and created separate client instances for browser, server components, and middleware. This ensured cookies were properly handled on both client and server sides.

### 3. **Row Level Security (RLS) Policies**
**Problem:** Initially, users could see other users' bookmarks through the API, and could potentially delete bookmarks they didn't own.

**Solution:** Implemented strict RLS policies in Supabase that check `auth.uid() = user_id` for all operations (SELECT, INSERT, UPDATE, DELETE). Also added user_id verification in client-side delete operations as an extra safety layer.

### 4. **URL Validation**
**Problem:** Users were adding URLs without http:// or https:// prefix, causing broken links when clicking.

**Solution:** Added URL validation using the built-in URL constructor. The form validates the URL before submission and provides clear error messages. Also set input type="url" for browser validation.

### 5. **Authentication Flow**
**Problem:** The OAuth redirect flow wasn't maintaining session properly, and users would see a flash of unauthenticated content.

**Solution:** Created a dedicated auth callback route and implemented middleware to handle session checks. The middleware redirects authenticated users away from the login page and unauthenticated users away from protected routes.

### 6. **Loading States**
**Problem:** Poor user experience during async operations (add, delete, initial load) with no visual feedback.

**Solution:** Implemented loading states for all async operations:
- Button disabling with loading text
- Spinner animations
- Skeleton loading states
- Disabled form inputs during submission

## Local Development Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/smart-bookmark-app.git
   cd smart-bookmark-app