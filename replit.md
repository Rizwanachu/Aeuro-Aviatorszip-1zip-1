# Aeuro Aviators

## Overview

Aeuro Aviators is a marketing and lead generation website for an aviation consultancy that connects Indian students with European flight training academies. The platform provides information about pilot training programs, displays a roadmap of the admission process, and captures enquiries from prospective students. The site features a modern, aviation-themed dark UI with animated components and a focus on EASA-licensed flight training in Europe.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS v4 with custom aviation-themed dark color palette
- **UI Components**: Shadcn/ui component library (New York style) with Radix UI primitives
- **Animations**: Framer Motion for scroll animations, parallax effects, and page transitions
- **State Management**: TanStack React Query for server state (currently minimal usage)
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **Build Tool**: Vite for frontend, esbuild for server bundling
- **Development**: Hot module replacement via Vite middleware in development mode

### Data Storage
- **Schema Definition**: Drizzle ORM with PostgreSQL dialect
- **Current Storage**: In-memory storage implementation (`MemStorage` class)
- **Database Ready**: Schema and Drizzle config prepared for PostgreSQL (requires `DATABASE_URL` environment variable)
- **Schema**: Simple users table with id, username, and password fields

### Project Structure
```
client/           # Frontend React application
  src/
    components/   # Reusable UI components (Hero, Navbar, Timeline, etc.)
    components/ui # Shadcn UI primitives
    pages/        # Route pages (Home, About, Programs, Contact, etc.)
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route registration
  storage.ts      # Data storage interface and implementation
  static.ts       # Static file serving for production
  vite.ts         # Vite dev server integration
shared/           # Shared code between client and server
  schema.ts       # Drizzle database schema
```

### Key Design Patterns
- **Component-Based UI**: Self-contained React components with colocated styling
- **Storage Interface Pattern**: `IStorage` interface allows swapping between memory and database implementations
- **Path Aliases**: `@/` for client source, `@shared/` for shared code, `@assets/` for static assets

## External Dependencies

### Third-Party Services
- **Email**: Mailto links for enquiry form submissions (no backend email service integrated)
- **Fonts**: Google Fonts (Montserrat, Inter, Space Grotesk)

### Database
- **PostgreSQL**: Configured via Drizzle ORM but not yet connected
- **Neon Database**: `@neondatabase/serverless` package included for serverless PostgreSQL

### Key Frontend Libraries
- Framer Motion (animations)
- Embla Carousel (testimonial carousel)
- React Day Picker (calendar component)
- Lucide React (icons)

### Build & Development
- Vite with React plugin
- Tailwind CSS v4 with Vite plugin
- Custom Replit plugins for development (cartographer, dev-banner, error overlay)