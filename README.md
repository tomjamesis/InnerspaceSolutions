# Innerspace Solutions

A full-stack web application for a loft conversion company.

## Project Structure

```
InnerspaceSolutions/
├── UI/                 # React TypeScript frontend application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── store/
│   │   ├── styles/
│   │   └── hooks/
└── backend/           # .NET Core Web API backend
    └── InnerspaceSolutions.Api/
        ├── Controllers/
        ├── Models/
        └── Services/
```

## Getting Started

### UI Application

1. Navigate to the UI directory:
```bash
cd UI
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The UI application will be available at http://localhost:3000

### Backend API

1. Navigate to the backend directory:
```bash
cd backend/InnerspaceSolutions.Api
```

2. Run the API:
```bash
dotnet run
```

The API will be available at http://localhost:5000

## Features

- Responsive design with mobile-first approach
- Interactive image carousel
- Contact form with backend email integration
- Testimonials display
- Project showcase
- Redux state management
- TypeScript for enhanced type safety
- SCSS modules for styling
- ASP.NET Core Web API backend
- Service-based architecture
