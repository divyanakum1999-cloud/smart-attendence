# Smart Attendance System - Backend

## Overview
The Smart Attendance System is a full-stack application designed to streamline attendance management using FastAPI for the backend and React for the frontend. This document provides instructions for setting up and running the backend portion of the application.

## Features
- User authentication and authorization
- Attendance check-in and reporting
- Admin dashboard for monitoring attendance data
- JWT-based security for API endpoints

## Prerequisites
- Python 3.7 or higher
- pip (Python package installer)
- PostgreSQL or any other supported database

## Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd smart-attendance-system/backend
   ```

2. **Create a Virtual Environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```

3. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure Database**
   Update the database connection settings in `app/core/config.py` to match your database configuration.

5. **Run Migrations**
   Ensure that Alembic is set up correctly and run the migrations to create the necessary database tables.
   ```bash
   alembic upgrade head
   ```

6. **Start the FastAPI Application**
   ```bash
   uvicorn app.main:app --reload
   ```

7. **Access the API Documentation**
   Open your browser and navigate to `http://127.0.0.1:8000/docs` to access the interactive API documentation provided by FastAPI.

## Directory Structure
- `app/`: Contains the main application code.
  - `api/`: API endpoints for attendance management.
  - `core/`: Configuration settings.
  - `models/`: SQLAlchemy models for database entities.
  - `schemas/`: Pydantic schemas for data validation.
  - `services/`: Business logic for attendance operations.
  - `utils/`: Utility functions for authentication and token management.
- `requirements.txt`: Lists the required Python packages.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.