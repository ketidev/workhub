# WorkHub – Frontend

WorkHub is a ticket management application built with **Next.js, React, TypeScript, and Tailwind CSS**. It provides a structured interface for managing tickets and communicating with a backend API.

## Tech Stack

- **Next.js** – React framework (App Router)
- **React** – UI development
- **TypeScript** – Static typing
- **Tailwind CSS** – Styling
- **Lucide React** – Icons
- **REST API** – Backend communication

## Features

### Ticket Management

- Display tickets retrieved from the backend.
- Reusable and configurable data table.
- Dynamic table columns.
- Support for custom cell rendering.
- Optional Edit and Delete actions.

### Search

- Global search component.
- Controlled search input.
- Search requests sent to the backend.
- Debounced search to reduce unnecessary API requests.

### Server-side Pagination

- Pagination handled by the backend.
- Dynamic page navigation.
- Configurable page size.
- Displays current page, total pages, and total records.
- Automatically returns to the first page when the search query changes.

### API Integration

- Centralized API service.
- Centralized API endpoint configuration.
- Dedicated ticket service.
- Type-safe API requests and responses.
- Support for GET, POST, PUT, and DELETE methods.

## Development Status

WorkHub frontend is currently under active development.
