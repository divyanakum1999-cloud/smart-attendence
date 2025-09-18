# Smart Attendance System

## Overview
The Smart Attendance System is a full-stack application designed to streamline the attendance process using modern web technologies. The system consists of a FastAPI backend and a React frontend, providing a seamless experience for users to check in and manage attendance records.

## Project Structure
The project is organized into two main directories: `backend` and `frontend`.

### Backend
The backend is built using FastAPI and includes the following components:

- **app**: Contains the main application logic.
  - **main.py**: Entry point of the FastAPI application.
  - **api**: Defines the API endpoints.
    - **attendance.py**: Handles attendance-related operations.
  - **core**: Configuration settings for the application.
    - **config.py**: Holds configuration variables.
  - **models**: SQLAlchemy models for the database.
    - **user.py**: Defines the User, Attendance, Device, and AuditLog models.
  - **schemas**: Pydantic schemas for data validation.
    - **attendance.py**: Schemas related to attendance data.
  - **services**: Business logic for attendance operations.
    - **attendance_service.py**: Contains functions for checking in users and generating reports.
  - **utils**: Utility functions for authentication.
    - **auth.py**: Functions for JWT token management and password hashing.
- **requirements.txt**: Lists the dependencies required for the backend.
- **README.md**: Documentation for setting up and running the backend.

### Frontend
The frontend is built using React and includes the following components:

- **public**: Contains static files.
  - **index.html**: Main HTML file for the React application.
- **src**: Source code for the React application.
  - **App.tsx**: Main component that sets up routing and layout.
  - **index.tsx**: Entry point for rendering the React application.
  - **components**: Reusable components.
    - **AttendanceTable.tsx**: Component for displaying attendance data.
  - **pages**: Different pages of the application.
    - **Dashboard.tsx**: Admin dashboard displaying KPIs and charts.
    - **Login.tsx**: User login page.
  - **services**: API call functions.
    - **api.ts**: Functions for making requests to the backend.
  - **types**: TypeScript types for data structures.
    - **attendance.ts**: Types related to attendance data.
- **package.json**: Configuration file for npm, listing dependencies and scripts.
- **tsconfig.json**: TypeScript configuration file.
- **README.md**: Documentation for setting up and running the frontend.

## Setup Instructions

### Backend
1. Navigate to the `backend` directory.
2. Install the required dependencies:
   ```
   pip install -r requirements.txt
   ```
3. Run the FastAPI application:
   ```
   uvicorn app.main:app --reload
   ```

### Frontend
1. Navigate to the `frontend` directory.
2. Install the required dependencies:
   ```
   npm install
   ```
3. Start the React application:
   ```
   npm start
   ```

## Features
- User authentication and authorization.
- Attendance check-in and reporting.
- Admin dashboard for monitoring attendance data.
- Responsive design for mobile and desktop users.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.