# Setup Guide
  
## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Environment Variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Set up Database** (Optional - for persistence)
   Run the SQL schema from `database/schema.sql` in your Supabase project or PostgreSQL database.

4. **Run Development Server**
   ```bash
   npm run dev
   ```

5. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Features Implemented

✅ **Landing Page** - Beautiful introduction to the app
✅ **Authentication Pages** - Sign in and Sign up (ready for Supabase integration)
✅ **Dashboard** - Main planner interface
✅ **Monthly View** - Grid calendar with handwriting canvas per day
✅ **Weekly View** - Time-based weekly planner with hourly slots
✅ **Handwriting Canvas** - Draw/write directly on calendar days using Fabric.js
✅ **To-Do List Panel** - Task management sidebar (visible in week view)
✅ **Comments/Notes** - Sticky note style comments component
✅ **Paper-like Design** - Calm, minimal interface with handwriting fonts
✅ **View Toggle** - Switch between Month and Week views instantly

## Project Structure

```
SCHEDULE-CALANDER/
├── app/
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Main planner dashboard
│   ├── layout.tsx         # Root layout with fonts
│   ├── globals.css        # Paper-like styling
│   └── page.tsx           # Landing page
├── components/
│   ├── calendar/          # Monthly & Weekly views
│   ├── handwriting-canvas.tsx  # Drawing component
│   ├── todo-list-panel.tsx     # Task management
│   ├── comment-note.tsx        # Comments/notes
│   ├── dashboard-navbar.tsx    # Navigation
│   └── ui/                # Reusable UI components
├── database/
│   └── schema.sql         # Database schema
├── lib/
│   └── utils.ts           # Utility functions
└── types/
    └── index.ts          # TypeScript types
```

## Next Steps

1. **Integrate Supabase Auth** - Connect the auth pages to Supabase authentication
2. **Add Data Persistence** - Connect canvas data and tasks to the database
3. **Implement Task Extraction** - Add handwriting recognition to extract tasks
4. **Add Export Feature** - PDF export functionality
5. **Enhance Handwriting** - Add pressure sensitivity and more brush options

## Design Notes

- **Font**: Kalam (Google Fonts) for handwriting feel
- **Colors**: Off-white paper (#FAF9F6) with soft shadows
- **Interactions**: Smooth transitions, hover effects, paper texture
- **Accessibility**: Keyboard navigation support, high contrast mode ready

## Troubleshooting

**Fabric.js import errors**: These will resolve after running `npm install`

**Canvas not drawing**: Make sure you're clicking and dragging on the canvas area

**Styling issues**: Ensure Tailwind CSS is properly configured and PostCSS is running

