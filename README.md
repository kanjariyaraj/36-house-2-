# Event Management & Coordination Platform

A complete Event Management & Coordination Platform built with Next.js, MongoDB Atlas, and modern web technologies.

## Features

- **Authentication & Roles**: JWT authentication with bcrypt hashing, role-based access control
- **Organizer Features**: Event creation, financial dashboard, vendor management
- **Attendee Features**: Event registration, personalized recommendations, digital badge
- **Sponsor Features**: Sponsorship packages, lead tracking, ROI metrics
- **Vendor Features**: Document submission, compliance tracking, performance metrics
- **Real-time Updates**: MongoDB Change Streams with Server-Sent Events
- **Data Analytics**: MongoDB Aggregation Pipelines for insights
- **Modern UI**: Tailwind CSS, Framer Motion animations, responsive design

## Tech Stack

- **Frontend**: Next.js 13+ (App Router), TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes, MongoDB Atlas
- **Authentication**: JWT, bcrypt
- **Real-time**: MongoDB Change Streams, Server-Sent Events
- **Data Visualization**: Recharts
- **Deployment**: Vercel

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd event-management-platform
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the root directory with the following variables:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Visit [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
src/
├── app/                 # Next.js app router pages
├── components/          # React components
├── lib/                 # Utility functions and database connections
├── models/              # Mongoose models
└── styles/              # Global styles
```

## Deployment

The application can be deployed to Vercel with minimal configuration. Make sure to set the environment variables in your Vercel project settings.

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)