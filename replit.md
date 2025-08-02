# PayrollFlex - Smart Payroll Management System

## Overview

PayrollFlex is a comprehensive payroll management system built as a full-stack web application. It provides intelligent payroll calculation capabilities with support for complex rules, work schedules, and employee management. The system handles hourly and fixed salary employees, overtime calculations, surcharges, and generates detailed reports.

The application features a modern React frontend with shadcn/ui components and an Express.js backend with PostgreSQL database integration using Drizzle ORM. It includes user authentication, role-based access control, and a clean administrative interface for managing employees, payroll rules, work schedules, and processing payroll calculations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system variables
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript for end-to-end type safety
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Session Management**: Express sessions with PostgreSQL session store
- **API Design**: RESTful API endpoints with structured error handling
- **Logging**: Custom logging service with structured output

### Database Design
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Core Entities**:
  - Users table for authentication and authorization
  - Employees table with payment type (hourly/fixed) support
  - Payroll rules with position-based configurations
  - Work schedules with time ranges and surcharge definitions
  - Special rules for exceptional payroll conditions
  - Time entries for tracking work hours
  - Payroll calculations for historical records

### Authentication & Authorization
- **Authentication Method**: JWT tokens with 24-hour expiration
- **Password Security**: bcrypt hashing with salt rounds
- **Session Storage**: PostgreSQL-backed session storage using connect-pg-simple
- **Authorization**: Role-based access control (admin role system)
- **Token Management**: Bearer token authentication for API requests

### Business Logic Architecture
- **Payroll Service**: Centralized service for complex payroll calculations
- **Rule Engine**: Supports base rates, overtime percentages, and surcharge calculations
- **Employee Management**: Handles both hourly and fixed salary payment types
- **Time Tracking**: Flexible time entry system with status tracking
- **Calculation Engine**: Processes regular hours, overtime, and applies appropriate surcharges

## External Dependencies

### Database & ORM
- **@neondatabase/serverless**: Neon PostgreSQL serverless database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database migration and schema management tool

### UI & Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx & tailwind-merge**: Conditional class name utilities

### Forms & Validation
- **react-hook-form**: Performant forms with minimal re-renders
- **@hookform/resolvers**: Integration between React Hook Form and validation libraries
- **zod**: Runtime type validation and schema validation
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation

### State Management & Data Fetching
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing library for React

### Authentication & Security
- **jsonwebtoken**: JWT token generation and verification
- **bcrypt**: Password hashing and verification
- **connect-pg-simple**: PostgreSQL session store for Express

### Development & Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit integration for development

### Utilities & Date Handling
- **date-fns**: Modern date utility library
- **nanoid**: URL-safe unique string ID generator
- **cmdk**: Command menu component for search interfaces