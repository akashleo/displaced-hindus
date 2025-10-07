# Displaced Hindus Registry - Backend API

Backend API server for the Displaced Hindus Registry application.

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Prerequisites

- Node.js 18+ and npm
- MongoDB (local installation or MongoDB Atlas account)

## Installation

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/displacedhindus
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

4. **Start MongoDB** (if running locally)
```bash
mongod
```

5. **Start the development server**
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `POST /api/auth/logout` - Logout user (Protected)

### Stories
- `GET /api/stories` - Get all stories (Public)
- `GET /api/stories/:id` - Get single story (Public)
- `GET /api/stories/my/story` - Get user's story (Protected)
- `POST /api/stories` - Create story (Protected)
- `PUT /api/stories/:id` - Update story (Protected)
- `DELETE /api/stories/:id` - Delete story (Protected)

### Users
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update user profile (Protected)

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics (Public)

### Health Check
- `GET /api/health` - Server health check

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   ├── User.js              # User model
│   │   └── Story.js             # Story model
│   ├── controllers/
│   │   ├── auth.controller.js   # Authentication logic
│   │   ├── story.controller.js  # Story CRUD logic
│   │   ├── user.controller.js   # User profile logic
│   │   └── dashboard.controller.js # Dashboard stats
│   ├── routes/
│   │   ├── auth.routes.js       # Auth routes
│   │   ├── story.routes.js      # Story routes
│   │   ├── user.routes.js       # User routes
│   │   └── dashboard.routes.js  # Dashboard routes
│   ├── middleware/
│   │   ├── auth.middleware.js   # JWT authentication
│   │   ├── validation.middleware.js # Input validation
│   │   └── error.middleware.js  # Error handling
│   ├── services/
│   │   └── translation.service.js # Translation service
│   └── utils/
│       ├── jwt.util.js          # JWT utilities
│       └── response.util.js     # Response helpers
├── server.js                     # Entry point
├── package.json
├── .env.example
└── README.md
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in requests:

**Header:**
```
Authorization: Bearer <token>
```

**Or Cookie:**
```
token=<token>
```

## Request Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+91-9876543210"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Story
```bash
POST /api/stories
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe",
  "phone": "+91-9876543210",
  "bangladeshLocation": "Dhaka",
  "bangladeshPincode": "1000",
  "currentLocation": "Kolkata, West Bengal",
  "storyText": "My displacement story...",
  "storyLanguage": "english"
}
```

### Get All Stories (with pagination)
```bash
GET /api/stories?page=1&limit=10
```

### Get Dashboard Stats
```bash
GET /api/dashboard/stats
```

## Error Handling

All errors follow this format:
```json
{
  "success": false,
  "message": "Error message",
  "errors": [] // Optional validation errors
}
```

## Security Features

- **Helmet.js** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - Prevent abuse
- **Password Hashing** - bcrypt
- **JWT Authentication** - Secure tokens
- **Input Validation** - express-validator

## Translation Feature

The API supports Bengali ↔ English translation for stories. Configure translation API in `.env`:

```env
TRANSLATION_API_KEY=your_api_key
TRANSLATION_API_URL=https://translation.googleapis.com/language/translate/v2
```

Supported translation services:
- Google Translate API
- LibreTranslate (self-hosted or public)

## Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  hasSubmittedStory: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Story
```javascript
{
  userId: ObjectId (unique),
  name: String,
  phone: String,
  bangladeshLocation: String,
  bangladeshPincode: String,
  currentLocation: String,
  storyText: String,
  storyLanguage: String ('bengali' | 'english'),
  translatedText: String,
  isVerified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Development

```bash
# Install dependencies
npm install

# Run in development mode with auto-reload
npm run dev

# Run in production mode
npm start
```

## Testing

Test the API using:
- Postman
- Thunder Client (VS Code extension)
- curl commands

## Deployment

See [DEPLOYMENT_GUIDE.md](../docs/DEPLOYMENT_GUIDE.md) for production deployment instructions.

## License

[To be determined]
