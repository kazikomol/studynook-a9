# StudyNook — Library Study Room Booking

**StudyNook** is a full-stack web application where students and library users can list study rooms they control, and any registered user can browse, search, filter and book those rooms for a specific date and time slot. Time-conflict detection prevents double-booking, room owners manage their own listings, and every user has a dashboard for their bookings.

## Live Site

- **Live Site URL:** https://studynook-a9.vercel.app
- **Client Repository:** https://github.com/kazikomol/studynook-a9
- **Server Repository:** https://github.com/kazikomol/studynook-server

## Key Features

- **Browse latest rooms:** The home page shows the latest 6 available study rooms as equal-height cards with image, floor, capacity, hourly rate and amenity chips.
- **Search and filter:** The Rooms page supports search by room name, amenity checkbox filters (Whiteboard, Projector, Wi-Fi, Power Outlets, Quiet Zone, Air Conditioning) and a maximum hourly-rate filter.
- **Secure authentication:** Email/password registration and login plus Google OAuth, powered by Better Auth with a JWT plugin; sessions are kept in HTTP-only cookies and private routes stay logged in on reload.
- **Owner CRUD:** Logged-in users can add a room, see their own listings, and edit or delete only the rooms they own.
- **Booking with conflict prevention:** Book a room by date and hourly time slot with a live total-cost calculation; overlapping bookings for the same room are rejected by the server.
- **My Bookings dashboard:** View confirmed and cancelled bookings with room image, date, time and cost, and cancel an upcoming booking from a confirmation modal.
- **Polished responsive UI:** Fully responsive for mobile, tablet and desktop, with toast notifications, loading spinners, a custom 404 page, dynamic page titles and a dark/light theme toggle.

## Tech Stack

**Client:** Next.js (App Router), React, Tailwind CSS, HeroUI, Better Auth, react-hot-toast, Swiper, Lucide and React Icons.

**Server:** Node.js, Express, MongoDB, JWT verification, dotenv and CORS. See the server repository for the API.

## Local Development Setup

### Prerequisites

- Node.js 18 or higher
- npm
- A MongoDB connection string
- The StudyNook server running (see the server repository)

### Setup Instructions

```bash
# Clone the client repository
git clone https://github.com/kazikomol/studynook-a9.git
cd studynook-a9

# Install dependencies
npm install
```

Create a `.env.local` file in the project root (see `.env.example`):

```bash
NEXT_PUBLIC_API_URL=http://localhost:8080
MONGODB_URI=your-mongodb-connection-string
BETTER_AUTH_SECRET=your-better-auth-secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

Then start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the StudyNook Express server |
| `MONGODB_URI` | MongoDB connection string used by Better Auth |
| `BETTER_AUTH_SECRET` | Secret used to sign auth sessions/tokens |
| `BETTER_AUTH_URL` | Public URL of this client app |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |

Never commit real secrets. Keep them in `.env.local` locally and in your hosting provider's environment settings in production.
