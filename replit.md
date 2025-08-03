# Flight Booking Application

## Overview

This is a full-stack flight booking application built with React (frontend) and Express.js (backend). The application allows users to search for flights between different airports, view flight results, and simulate booking functionality. It features a modern UI built with shadcn/ui components and Tailwind CSS, with a PostgreSQL database for data persistence using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system variables
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: Wouter for lightweight client-side routing

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for airports and flights
- **Development Server**: Custom Vite integration for SSR and HMR
- **Error Handling**: Centralized error middleware with structured error responses

### Data Storage
- **Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **ORM**: Drizzle ORM for type-safe database operations
- **Migration**: Drizzle Kit for schema migrations
- **In-Memory Fallback**: MemStorage class provides in-memory data storage for development
- **Schema**: Well-defined tables for airports and flights with proper relationships

### Database Schema
- **Airports Table**: Stores airport information (code, name, city, country)
- **Flights Table**: Stores flight details (airline, flight number, routes, pricing, schedules)
- **Validation**: Zod schemas ensure data integrity between frontend and backend

### Authentication & Authorization
- Currently uses basic session handling with express-session
- Session storage configured with connect-pg-simple for PostgreSQL-backed sessions
- No complex authentication system implemented (suitable for demo/prototype)

### API Structure
- **GET /api/airports**: Retrieve all airports
- **GET /api/airports/search**: Search airports by query string
- **GET /api/airports/:code**: Get specific airport by code
- **POST /api/flights/search**: Search flights with filtering parameters
- **Validation**: Request/response validation using Zod schemas

### Development Workflow
- **Hot Reloading**: Vite HMR for instant frontend updates
- **TypeScript**: Full type safety across the stack with shared types
- **Code Organization**: Monorepo structure with shared schemas and clear separation of concerns
- **Database Management**: Simple npm scripts for database operations

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form
- **Backend Framework**: Express.js with TypeScript support
- **Build Tools**: Vite, esbuild for production builds

### Database & ORM
- **Database Driver**: @neondatabase/serverless for PostgreSQL connectivity
- **ORM**: Drizzle ORM with drizzle-zod for schema validation
- **Session Storage**: connect-pg-simple for PostgreSQL session management

### UI & Styling
- **Component Library**: Comprehensive shadcn/ui component collection built on Radix UI
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Icons**: Lucide React for consistent iconography
- **Animations**: Class Variance Authority for component variants

### State Management & Data Fetching
- **Server State**: TanStack React Query for caching and synchronization
- **Form Validation**: React Hook Form with Hookform Resolvers
- **Schema Validation**: Zod for runtime type checking

### Development Tools
- **TypeScript**: Full TypeScript setup with path mapping
- **Development Server**: Custom Vite integration with Replit-specific plugins
- **Error Overlay**: @replit/vite-plugin-runtime-error-modal for better debugging

### Utility Libraries
- **Date Handling**: date-fns for date manipulation
- **CSS Utilities**: clsx and tailwind-merge for conditional styling
- **Carousel**: embla-carousel-react for interactive components
- **Command Palette**: cmdk for search interfaces

### Hosting & Deployment
- **Platform**: Configured for Replit deployment with specific banner integration
- **Build Process**: Optimized for both development and production environments
- **Static Assets**: Vite handles asset optimization and bundling