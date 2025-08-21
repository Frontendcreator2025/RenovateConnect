# Overview

RenovateConnect is a contractor marketplace platform that connects homeowners with verified contractors for home renovation projects. The application enables homeowners to post projects and receive competitive bids from licensed contractors, while providing contractors with a platform to showcase their services and connect with potential clients. The system includes features for project management, bidding, messaging, reviews, and user verification.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript for type safety and better developer experience
- **Routing**: Wouter for lightweight client-side routing without the complexity of React Router
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Radix UI components with shadcn/ui for accessible, customizable design system
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Runtime**: Node.js with Express.js as the web framework
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: connect-pg-simple for PostgreSQL-backed session storage
- **API Design**: RESTful API with structured error handling and request logging
- **Development**: Vite for fast development builds and hot module replacement

## Database Design
- **ORM**: Drizzle ORM chosen for its TypeScript-first approach and excellent type inference
- **Schema**: Shared schema definitions between client and server for type consistency
- **Tables**: Users, contractors, projects, bids, messages, and reviews with proper foreign key relationships
- **Validation**: Zod schemas for runtime validation that integrate with TypeScript types

## Authentication & Authorization
- **Session-based**: Traditional session management with PostgreSQL storage
- **User Types**: Differentiated user roles (homeowner vs contractor) with appropriate permissions
- **Verification**: Contractor verification system for building trust in the platform

## Key Design Patterns
- **Monorepo Structure**: Shared types and schemas between client and server in `/shared` directory
- **Component Architecture**: Reusable UI components with consistent props interfaces
- **Error Handling**: Centralized error handling with user-friendly messages
- **Data Fetching**: React Query for caching, synchronization, and optimistic updates
- **Form Validation**: Schema-driven validation using Zod for both client and server

# External Dependencies

## Database & Hosting
- **Neon Database**: Serverless PostgreSQL database for scalable data storage
- **Drizzle Kit**: Database migration and schema management tools

## UI & Styling
- **Radix UI**: Headless component library for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component system built on Radix UI and Tailwind

## Development Tools
- **Vite**: Build tool for fast development and optimized production builds
- **TypeScript**: Static typing for improved code quality and developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **React**: Core frontend framework for building user interfaces

## Runtime Libraries
- **Express.js**: Web application framework for the backend API
- **TanStack Query**: Data fetching and caching library for React
- **React Hook Form**: Performance-focused form library with minimal re-renders
- **Date-fns**: Modern date utility library for date manipulation and formatting