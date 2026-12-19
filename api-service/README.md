# WorkHub – Backend API

## Overview

WorkHub is a backend API built with **Python, FastAPI, and PostgreSQL**. It provides a structured foundation for managing tickets through RESTful endpoints.

The project follows a layered architecture to separate HTTP handling, business logic, database operations, and data models.

## Tech Stack

- **Python**
- **FastAPI** – REST API framework
- **PostgreSQL** – Relational database
- **Psycopg 3** – PostgreSQL database connectivity
- **Pydantic** – Data validation and serialization
- **UUID** – Unique record identifiers

## Architecture

The backend follows a layered architecture:

```text
Client
  |
  v
Routes
  |
  v
Controllers
  |
  v
Services
  |
  v
Repositories
  |
  v
PostgreSQL
```

### Layer Responsibilities

| Layer            | Responsibility                                          |
| ---------------- | ------------------------------------------------------- |
| Routes           | Defines API endpoints and HTTP methods                  |
| Controllers      | Handles incoming requests and API responses             |
| Services         | Contains business logic and coordinates operations      |
| Repositories     | Handles database queries and data access                |
| Models / Schemas | Defines data structures and API request/response models |
| Config           | Manages application and database configuration          |

## Repository Pattern

The project uses a generic `BaseRepository` to avoid duplicating common database operations across repositories.

### BaseRepository

The generic repository provides reusable CRUD operations:

- `create()` – Creates a new database record.
- `get_list()` – Retrieves records with optional search and pagination.
- `get_by_id()` – Retrieves a record by its UUID.
- `update()` – Updates an existing record.
- `delete()` – Deletes a record.

The repository uses Pydantic response models to convert database results into structured Python objects.

### Query Builder

Common query-building logic is separated into `query_builder.py`.

It currently provides:

- `apply_search()` – Builds dynamic search conditions using PostgreSQL `ILIKE`.
- `apply_pagination()` – Adds `LIMIT` and `OFFSET` to SQL queries.

### TicketRepository

`TicketRepository` extends `BaseRepository` and provides ticket-specific configuration:

- Database table: `tickets`
- Response model: `TicketResponse`
- Searchable fields: `title`, `description`, `customer_name`

Sorting configuration can also be defined by individual repositories.

## Current API Functionality

The ticket repository supports the database operations required by the ticket API:

| Operation | Description                |
| --------- | -------------------------- |
| Create    | Create a ticket            |
| Get List  | Retrieve tickets           |
| Get by ID | Retrieve a specific ticket |
| Update    | Update an existing ticket  |
| Delete    | Delete a ticket            |

The list operation supports optional search and pagination.

## Error Handling and Logging

- Database operations use exception handling.
- Repository errors are logged with operation-specific context.
- Exceptions are re-raised so higher application layers can handle them.
- Database constraints enforce data integrity.

## Design Principles

- Separation of concerns
- Reusable repository logic
- Generic repository pattern
- Parameterized SQL queries
- Centralized query-building utilities
- Pydantic-based data serialization
- Clear separation between API and database layers
