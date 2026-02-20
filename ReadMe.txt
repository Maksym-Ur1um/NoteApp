# NoteApp (Full-Stack CRUD Application)

A modern full-stack application for managing personal notes. The project demonstrates a clean separation of concerns using the Controller-Service-Repository pattern on the backend and a modular architecture on the frontend.

## Features

- Full CRUD operations (Create, Read, Update, Delete).
- Asynchronous data processing at all layers (async/await).
- Persistent storage using MS SQL Server.
- Global XSS protection and input validation.
- Responsive UI with immediate user feedback (UX optimization).
- Comprehensive Unit Testing suite.

## Technology Stack

### Backend
- Framework: ASP.NET Core Web API (.NET 8.0)
- ORM: Entity Framework Core
- Database: Microsoft SQL Server

### Testing Tools
- Framework: xUnit
- Mocking: Moq
- Data Generation: AutoFixture
- Assertions: FluentAssertions

### Frontend
- Language: Vanilla JavaScript (ES6 Modules)
- Styling: CSS3 (Custom properties and Flexbox)
- HTML: HTML5 Semantic tags

## Architecture Overview

The backend follows a layered architecture to ensure maintainability and testability:
1. **Controller Layer:** Handles HTTP requests and returns appropriate Status Codes (200 OK, 404 Not Found, etc.).
2. **Service Layer:** Contains business logic and orchestrates data flow.
3. **Repository Layer:** Manages direct interactions with the database via EF Core.



## Getting Started

### 1. Database Configuration
1. Ensure MS SQL Server is running.
2. Update the connection string in `appsettings.json`:
   "NoteAppConnection": "Server=YOUR_SERVER;Database=NotesDb;Trusted_Connection=True;TrustServerCertificate=True;"
3. Run migrations to create the database:
   dotnet ef database update

### 2. Running the API
1. Navigate to the API project directory.
2. Execute:
   dotnet run
3. The API documentation will be available via Swagger (typically https://localhost:7234/swagger).

### 3. Running the Frontend
1. Open the frontend folder using a local web server (e.g., Live Server in VS Code).
2. Ensure the `BASE_URL` in `js/api/noteApi.js` matches your local API address.

## Testing

The project includes unit tests for the Service layer. To execute the tests, run the following command in the test project directory:
   dotnet test