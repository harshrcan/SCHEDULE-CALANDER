# Handwritten Calendar Web App

A digital planner that feels like paper - a visual-first calendar app with handwriting support, monthly and weekly views, and intelligent task management.

## Features

- 📅 **Monthly & Weekly Views** - Switch between month and week views instantly
- ✍️ **Handwriting Support** - Write tasks, notes, and time blocks naturally
- ✅ **Auto To-Do List** - Generate and manage tasks from handwritten content
- 💬 **Comments & Notes** - Add typed comments and notes to your calendar
- 🎨 **Paper-like Design** - Calm, minimal interface that feels like a notebook

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Canvas**: Fabric.js for handwriting
- **Backend**: Supabase (PostgreSQL)
- **Fonts**: Kalam (handwriting-style)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- (Optional) Supabase account for data persistence

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables (optional)
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Database Setup (Optional)

If you want to persist data, run the SQL schema from `database/schema.sql` in your Supabase project.

See [SETUP.md](./SETUP.md) for detailed setup instructions.

## Project Structure

```
SCHEDULE-CALANDER/
├── app/                 # Next.js app directory
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # Main planner dashboard
│   └── api/            # API routes
├── components/         # React components
│   ├── calendar/       # Calendar views
│   ├── canvas/         # Handwriting canvas
│   └── ui/             # UI components
├── lib/                # Utilities and helpers
└── types/              # TypeScript types
```

## Key Features

### Monthly View
- Full month grid with 7-day columns
- Handwriting canvas in each day cell
- Click to select, double-click for full-day view
- Today highlighting and date navigation

### Weekly View
- Time-based layout (6 AM - 11 PM)
- 7 day columns with hourly slots
- Handwriting canvas per time slot
- To-do list sidebar for task management

### Handwriting
- Natural drawing with mouse, trackpad, or stylus
- Auto-save functionality
- Canvas data persistence
- Smooth ink-like strokes

### Task Management
- Auto-generated to-do list
- Filter by All/Today/Pending
- Check off completed tasks
- Date-based organization

## Design Philosophy

This app prioritizes:
- Visual-first, not form-first
- Writing before typing
- Planning before productivity metrics
- A calm, paper-like experience

Think: *Notion + Apple Calendar + GoodNotes*, but lighter, faster, and web-first.

## Documentation

- [SETUP.md](./SETUP.md) - Detailed setup guide
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Complete feature list and implementation details

