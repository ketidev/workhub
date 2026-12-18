# WorkHub

WorkHub is a ticket management application built with Next.js and Python.

## Prerequisites

- Python 3.11+
- Node.js (LTS)
- Git

## Backend Setup

### 1. Navigate to the API directory

```bash
cd workhub-api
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

## Frontend Setup

Coming soon.

## Docker Setup

Coming soon.

## Environment Variables

Coming soon.
