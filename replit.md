# Overview

This is a FiveM UI Pack script built with React, TypeScript, and TailwindCSS. The application provides a comprehensive set of modern UI components for FiveM servers, including notifications, context menus, text UI overlays, progress bars, and alert dialogs. The design follows One UI 7 styling principles with a focus on sleek, modern aesthetics and user-friendly interactions. The script supports both client-side events and exports for flexible integration with FiveM resources.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: TailwindCSS with shadcn/ui component library for consistent, modern UI components
- **Component Structure**: Modular FiveM-specific components (NotificationSystem, ContextMenu, TextUI, ProgressBar, AlertDialog, SettingsDialog)
- **State Management**: React hooks (useState, useEffect) with localStorage for persistent user settings
- **Event System**: Custom FiveM event handling with window.addEventListener for message passing between FiveM client and UI
- **Build Tool**: Vite for fast development and optimized builds

## Backend Architecture
- **Server**: Express.js with minimal API surface - primarily serves static files
- **Runtime**: Node.js with ES modules
- **Development**: Hot module replacement and error overlay for development efficiency
- **Routing**: Simple health check endpoint for monitoring

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM (configured but minimal usage for this UI-focused application)
- **Local Storage**: Browser localStorage for user preferences (notification position, UI settings)
- **In-Memory**: Basic user management with MemStorage class for development

## FiveM Integration
- **Event System**: Custom event handlers for FiveM communication (`fivem:notify`, `fivem:context`, etc.)
- **Export Functions**: Standardized exports following FiveM conventions (`exports['gg-uipack']:Notify()`)
- **Client Events**: TriggerEvent support for server-to-client communication
- **Settings Persistence**: User preferences saved locally with `/settings` command support

## UI Component System
- **Notifications**: Toast-style notifications with success/error/info types and customizable positioning
- **Context Menus**: Right-click style menus with customizable options and positioning
- **Text UI**: Overlay text display with configurable positioning (top/center/bottom)
- **Progress Bars**: Animated progress indicators with color theming
- **Alert Dialogs**: Modal dialogs with customizable buttons and callbacks
- **Settings Dialog**: User preference management for component positioning and behavior

# External Dependencies

## Core Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (wouter for lightweight routing)
- **UI Framework**: Radix UI primitives for accessible base components
- **Styling**: TailwindCSS with PostCSS, class-variance-authority for component variants
- **Database**: Drizzle ORM with @neondatabase/serverless for PostgreSQL connectivity
- **Build Tools**: Vite with TypeScript support, esbuild for production builds

## Development Tools
- **Type Checking**: TypeScript with strict configuration
- **Development Server**: Vite dev server with HMR
- **Error Handling**: @replit/vite-plugin-runtime-error-modal for better error visualization
- **Code Mapping**: @replit/vite-plugin-cartographer for development in Replit environment

## FiveM Specific
- **Event Handling**: Custom implementation for FiveM's event system
- **Message Passing**: Window postMessage API for client-server communication
- **Export System**: Standard FiveM export pattern implementation
- **Settings Storage**: Browser localStorage for persistent user preferences

## UI Components
- **Component Library**: shadcn/ui components built on Radix UI primitives
- **Icons**: Lucide React for consistent iconography
- **Animations**: TailwindCSS animations with CSS transitions
- **Form Handling**: React Hook Form with Zod validation (configured but minimal usage)
- **State Management**: TanStack Query for any future API state management needs