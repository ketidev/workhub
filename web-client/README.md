# WorkHub – Frontend

WorkHub is a ticket management application built with **Next.js, React, TypeScript, and Tailwind CSS**. It provides a modular and reusable frontend architecture for managing tickets through a REST API.

## Tech Stack

- **Next.js** – React framework (App Router)
- **React** – Component-based UI development
- **TypeScript** – Static typing
- **Tailwind CSS** – Utility-first styling
- **Lucide React** – Icon library
- **React Hook Form** – Form state management and validation
- **REST API** – Backend communication

## Features

### Ticket Management

- Display and manage tickets retrieved from the backend.
- Full CRUD operations (Create, Read, Update, Delete).
- Reusable and configurable data table.
- Dynamic table columns and custom cell rendering.
- Optional Edit and Delete actions.
- Reusable dialogs for editing and deletion.

### Dynamic & Reusable Components

- **Dynamic Table** – Configurable table with reusable columns, custom cell rendering, and optional row actions.
- **Dynamic Form** – Configuration-driven forms with reusable input components.
- **Dynamic Input** – Reusable form fields supporting different input types and configurations.
- Reusable UI components for buttons, dialogs, and notifications.
- Shared components designed to maintain consistent UI behavior across the application.

### Search

- Global search component.
- Controlled search input.
- Backend-powered search.
- Debounced search to reduce unnecessary API requests.
- Automatic pagination reset when the search query changes.

### Server-side Pagination

- Pagination handled by the backend.
- Dynamic page navigation.
- Configurable page size.
- Displays current page, total pages, and total records.
- Automatic data refresh when navigating between pages.

### API Integration & Architecture

- Centralized API service for HTTP communication.
- Centralized API endpoint configuration.
- Dedicated feature-level API services.
- Facade pattern for separating UI components from application operations.
- Type-safe API requests and responses.
- Support for GET, POST, PUT, PATCH, and DELETE methods.
- Configurable request options, including timeout and loading behavior.
- Automatic retry mechanism for server errors.
- Centralized API error handling with a custom `ApiError` class.

### Loading & Error Handling

- Centralized global loading management.
- Request-based loading state tracking.
- Configurable global loading per API request.
- Local loading states for individual components and actions.
- Reusable loading indicators.
- Centralized error handling and consistent error messages.
- User feedback through reusable notification components.
- Separate success and error notifications.

### State & Data Management

- Custom React hooks for data fetching and state management.
- Separation of API logic from UI components.
- Automatic data refresh after Create, Update, and Delete operations.
- Independent loading and error states.
- Reusable data-fetching logic.

### Form Handling

- React Hook Form integration.
- Configuration-driven form fields.
- Reusable form components.
- Controlled form submission.
- Form state management and validation.
- Reusable Create and Update form patterns.

## Project Architecture

The frontend follows a modular, feature-based structure with shared infrastructure and reusable components.

- **Features** – Feature-specific components, hooks, services, facades, types, and configurations.
- **Shared** – Reusable UI components, API infrastructure, hooks, providers, and utilities.
- **Services** – API communication and business operations.
- **Facades** – An abstraction layer between UI components and application operations.
- **Hooks** – Encapsulated reusable state and data-fetching logic.

## Development Status

WorkHub frontend is currently under active development. New features, reusable components, and architectural improvements are being added incrementally.
