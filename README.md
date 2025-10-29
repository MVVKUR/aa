# QMS-OPSI Banking System

A comprehensive Queue Management System (QMS) for banking operations built with React, TypeScript, and Supabase.

## Features

- 🏦 **Multi-Service Banking**: Teller, Customer Service, Priority Banking, Corporate Banking
- 📱 **Kiosk Interface**: Self-service queue booking
- 📅 **Appointment System**: Advanced booking with time slot management
- 🔄 **Real-time Updates**: Live queue status and notifications
- 📊 **Analytics Dashboard**: Performance metrics and reporting
- 🎨 **Modern UI**: Built with Tailwind CSS and Radix UI components

## Quick Start

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start development server**:

   ```bash
   npm run dev
   ```

3. **Access the application**:
   - Open http://localhost:8080
   - Go to `/kiosk` for the customer-facing interface

## Database Configuration

The application automatically runs in **fallback mode** with mock data when no database is configured.

For full database functionality, see [SUPABASE_CONFIG_GUIDE.md](./SUPABASE_CONFIG_GUIDE.md).

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run typecheck` - Run TypeScript checking
- `npm test` - Run tests

## Project Structure

```
client/
├── components/     # Reusable UI components
├── contexts/       # React contexts for state management
├── pages/          # Application pages/routes
├── types/          # TypeScript type definitions
└── lib/           # Utility functions and configurations

supabase_setup.sql # Database schema and setup
```

## Architecture

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Radix UI
- **State Management**: React Context + Hooks
- **Database**: Supabase (PostgreSQL)
- **Real-time**: Supabase Realtime subscriptions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and type checking
5. Submit a pull request

## License

This project is licensed under the MIT License.
