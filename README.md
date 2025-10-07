# Displaced Hindus Registry

A web application to document and preserve the stories of Hindus displaced from Bangladesh to various parts of India.

## Overview

This platform provides a digital registry where displaced individuals can:
- Create an account with their personal information
- Submit their displacement story (one story per user)
- View stories from other displaced individuals
- Access a dashboard with statistics and insights

## Features

- **User Authentication**: Secure registration and login system
- **Story Submission**: Comprehensive form to document displacement experiences
- **Bilingual Support**: Write stories in Bengali or English with translation capabilities
- **Dashboard**: Visual statistics and insights about documented stories
- **Stories Gallery**: Browse and read individual stories
- **One Story Per User**: Ensures data integrity and prevents spam

## Tech Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Translation API Integration

### Frontend
- React 18 + Vite
- TailwindCSS + shadcn/ui
- React Router
- Axios

## Project Structure

```
displacedhindus/
├── backend/          # Express API server
├── frontend/         # React application
├── docs/            # Documentation
└── README.md        # This file
```

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd displacedhindus
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

3. **Setup Frontend**
```bash
cd frontend
npm install
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Documentation

- [Project Plan](./PROJECT_PLAN.md) - Detailed project planning and architecture
- [API Documentation](./docs/API_DOCUMENTATION.md) - API endpoints and usage
- [Database Schema](./docs/DATABASE_SCHEMA.md) - Database structure
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md) - Production deployment instructions

## Development Workflow

1. Create a feature branch from `main`
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## Environment Variables

### Backend
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/displacedhindus
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
TRANSLATION_API_KEY=your_translation_api_key
NODE_ENV=development
```

### Frontend
```
VITE_API_URL=http://localhost:5000/api
```

## Contributing

Contributions are welcome! Please read the contributing guidelines before submitting PRs.

## License

[To be determined]

## Contact

For questions or support, please contact [contact information].

## Acknowledgments

This project is dedicated to preserving the stories and experiences of displaced Hindu families from Bangladesh.
