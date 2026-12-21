# WorkHub

WorkHub is a ticket management application built with Next.js and Python.

## Prerequisites

- Python 3.11+
- Node.js (LTS)
- npm
- Git

## Backend

### 1. Navigate to the API directory

```bash
cd api-service
```

### 2. Create virtual environment

```bash
py -3.11 -m venv venv
```

### 3. Activate virtual environment

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the development server

```bash
python -m fastapi dev app/main.py
```

### 6. API Documentation

Once the server is running:

- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

## Frontend

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Getting Started

### 1. Navigate to the frontend directory

```bash
cd web-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000/api
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Docker Setup

Coming soon.

## Environment Variables

Coming soon.
