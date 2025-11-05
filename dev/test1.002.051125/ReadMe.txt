📋 AI Prompt – Task Management App (React-based, no Tailwind)

Project: Task Management & Personal Planner App

1. Sidebar (Collapsible + Expandable)

Sidebar shows profile picture (from Google account) + user’s name.

Greeting → "Hi, {name}" at the top.

Smooth animated collapse/expand using Framer Motion or CSS transitions.

Sections:

Tasks

Calendar

Filters (All, Important, Urgent, Completed, Today, Upcoming)

Theme Toggle (Light/Dark)

Sign Out

Ready to expand for Teams / Couples section.

2. Main Page Layout

Search Bar → for tasks/projects.

Task Segregation:

Long-Term Tasks: Tree/folder structure for projects + nested subtasks. Includes note-taking + updates.

Short-Term Tasks: Simple list view for daily items (food, groceries, LeetCode, etc.).

Master Root Section: “Do”

Two buttons under it:

Projects (nested, long-term)

Quick (short-term, list-based).

3. Calendar Integration

Google Calendar-style grid (using FullCalendar.js React wrapper).

Supports:

Personal planner

Inline deadlines/events.

4. Teams / Collaboration (Future Expansion)

Tabs for:

Personal

Couples (shared board)

Teams (collaborative workspace).

Shared completion animations (puzzle fill / plant growth).

5. Authentication & Database

Google Sign-In with Firebase Authentication.

Profile picture + name inherited from Google account.

Firestore → for tasks, notes, calendar events.

User-specific database collections (scoped by UID).

⚛️ Tech Stack (React + Bootstrap)
Frontend

React + Vite → modern dev setup.

React Router DOM → navigation (Tasks, Calendar, Teams).

Bootstrap 5 + React-Bootstrap → UI styling (buttons, grid, cards).

Framer Motion → sidebar animations + micro-interactions.

React Query (TanStack Query) → manage Firebase data fetching + caching.

Backend / Database

Firebase Firestore → real-time NoSQL DB for tasks/projects.

Firebase Authentication → Google login.

Firebase Storage (optional) → file uploads/attachments.

Calendar Integration

FullCalendar.js React wrapper → Google Calendar-like UI.

Styled with Bootstrap theme overrides.

State Management

Zustand (lightweight, simpler than Redux) OR Redux Toolkit for larger scaling.

Utilities

date-fns or Day.js → date/time operations.

React Icons / Lucide React → clean iconography.

✅ Do’s & Don’ts for Implementation
Do’s:

Use Bootstrap Grid & Utility classes for responsiveness.

Keep sidebar collapsible with smooth animation (Framer Motion).

Follow typography hierarchy:

Poppins → Headers, Buttons.

Inter → Tasks, Notes, Captions.

Implement Google Auth fully (don’t mock).

Sync profile info (name + photo) directly from Google account.

Don’ts:

Don’t mix Bootstrap with Tailwind (keep consistent).

Avoid inline styles → stick to CSS Modules/SCSS or Bootstrap classes.

Don’t overload animations → use subtle, purposeful micro-interactions.