# Supabase Configuration Guide

This application can run with or without Supabase. When Supabase is not configured, it automatically falls back to mock data.

## Option 1: Run with Fallback Mode (No Setup Required)

The application will automatically use mock/fallback data when no valid Supabase configuration is provided. This allows you to test and develop the application without setting up a database.

## Option 2: Configure Supabase (Full Database Integration)

To use real database functionality, follow these steps:

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Create a new project
4. Wait for the project to be set up

### 2. Get Your Project Credentials

1. In your Supabase dashboard, go to Settings > API
2. Copy your project URL (looks like: `https://your-project-id.supabase.co`)
3. Copy your anon/public key

### 3. Configure Environment Variables

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Update the `.env` file with your credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

### 4. Set Up Database Schema

Run the SQL script from `supabase_setup.sql` in your Supabase SQL editor to create the required tables and schemas.

### 5. Restart the Development Server

```bash
npm run dev
```

## Troubleshooting

### "NetworkError when attempting to fetch resource"

This error occurs when:

1. No Supabase configuration is provided (expected - app runs in fallback mode)
2. Invalid Supabase URL or the project doesn't exist
3. Network connectivity issues

The application will automatically handle these cases and run in fallback mode with mock data.

### Verifying Configuration

Check the browser console for these messages:

- ✅ "Network connectivity test: { connected: true }" - Supabase is reachable
- ⚠️ "Running in fallback mode" - Using mock data (no Supabase)
- ❌ Connection errors - Check your configuration

## Features Available in Each Mode

### Fallback Mode (No Supabase)

- ✅ UI and navigation
- ✅ Mock queue management
- ✅ Mock appointment booking
- ✅ Sample data for testing
- ❌ Real-time updates
- ❌ Data persistence

### Full Supabase Mode

- ✅ All fallback features
- ✅ Real-time queue updates
- ✅ Persistent data storage
- ✅ Full queue management system
- ✅ Appointment system with database
