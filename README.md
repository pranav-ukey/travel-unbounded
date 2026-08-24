# Travel Unbounded

A responsive full-stack travel website built as part of the Travel Unbounded Phase 1 Full Stack Developer assignment.

## Overview

Travel Unbounded is a travel company website showcasing curated destinations across India and international locations. Users can explore destinations, learn about the company and submit a travel enquiry.

The enquiry workflow is fully connected from the frontend to a backend API and MongoDB database.

## Tech Stack

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Next.js App Router
- Next.js API Routes
- MongoDB Atlas
- Mongoose
- Vercel

## Features

- Responsive travel website
- Travel Unbounded hero section
- India destination cards
- International destination cards
- About page
- Office locations
- Why choose us section
- Travel enquiry form
- Client-side validation
- Server-side validation
- Loading state
- Success and error feedback
- MongoDB persistence
- Created-at timestamp
- Basic SEO metadata

## Destinations

### India

- Kerala
- Himachal Pradesh
- Ladakh
- Andaman
- Goa

### International

- Kenya
- Vietnam
- Tanzania
- Iceland
- Sri Lanka

Destination and pricing information is static/dummy data as permitted by the assignment.

## Project Structure

```text
app/
├── about/
│   └── page.tsx
├── contact/
│   └── page.tsx
├── api/
│   └── enquiry/
│       └── route.ts
├── layout.tsx
├── page.tsx
└── globals.css

components/
├── Navbar.tsx
├── Footer.tsx
├── DestinationCard.tsx
├── DestinationSection.tsx
└── BookingForm.tsx

data/
└── destinations.ts

lib/
└── mongodb.ts

models/
└── Enquiry.ts
```

## Local Setup

Clone the repository:

```bash
git clone https://github.com/pranav-ukey/travel-unbounded.git
cd travel-unbounded
```

Install dependencies:

```bash
npm install
```

Create a .env.local file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
```

Start the development server:

```bash
npm run dev
```

Open the application at:

http://localhost:3000
## Environment Variables

The application requires the following environment variable:

MONGODB_URI=

The actual MongoDB connection string is stored in .env.local and is not committed to GitHub.

## API
POST /api/enquiry

Accepts and validates travel enquiry data and stores the enquiry in MongoDB.

The API performs server-side validation for:

- Full name
- Contact number
- Email
- Future travel date
- Number of people
- Hotel category
- Number of children

Successful response:

```json
{
  "success": true,
  "message": "Enquiry submitted successfully."
}
```

Invalid requests return HTTP 400.

Server or database errors return HTTP 500.

## Database

MongoDB Atlas is used to persist travel enquiries.

Each enquiry stores:

- Full name
- Country code
- Contact number
- Email
- Date of travel
- Number of people
- Hotel category
- Number of children
- Created timestamp
## Deployment

The application is deployed using Vercel.

The production environment requires:

```env
MONGODB_URI=your_mongodb_connection_string
```
## Assumptions and Features Skipped

The following features were intentionally not implemented because they are outside the Phase 1 requirements:

- Authentication
- Admin dashboard
- Payment gateway
- Real-time hotel inventory
- Real pricing system
- AI chatbot
- AI itinerary generation
- Destination CMS

Destination and pricing information uses static/dummy data as permitted by the assignment.

## Live Demo

https://travel-unbounded-ecru.vercel.app/

## GitHub

https://github.com/pranav-ukey/travel-unbounded

## Notes

The application focuses on the core Phase 1 workflow:
```text
Travel Website
      ↓
Enquiry Form
      ↓
Client-side Validation
      ↓
POST /api/enquiry
      ↓
Server-side Validation
      ↓
MongoDB
      ↓
Success/Error Response
      ↓
Confirmation UI
```

The application has been designed with responsive layouts for mobile, tablet and desktop screens.