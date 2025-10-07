# API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in requests using one of these methods:

### Header Authentication
```
Authorization: Bearer <token>
```

### Cookie Authentication
```
Cookie: token=<token>
```

## Response Format

All API responses follow this structure:

### Success Response
```json
{
  "success": true,
  "message": "Success message",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ /* optional validation errors */ ]
}
```

## Endpoints

### Authentication

#### Register User
```http
POST /auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+91-9876543210"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91-9876543210",
    "hasSubmittedStory": false
  }
}
```

#### Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91-9876543210",
    "hasSubmittedStory": true
  }
}
```

#### Get Current User
```http
GET /auth/me
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+91-9876543210",
      "hasSubmittedStory": true
    }
  }
}
```

#### Logout
```http
POST /auth/logout
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### Stories

#### Get All Stories
```http
GET /stories
```

**Query Parameters:**
- `page` (number, optional): Page number (default: 1)
- `limit` (number, optional): Items per page (default: 10)
- `currentLocation` (string, optional): Filter by current location
- `bangladeshLocation` (string, optional): Filter by Bangladesh location

**Response:**
```json
{
  "success": true,
  "message": "Stories retrieved successfully",
  "data": {
    "stories": [
      {
        "_id": "story_id",
        "userId": {
          "_id": "user_id",
          "name": "John Doe"
        },
        "name": "John Doe",
        "phone": "+91-9876543210",
        "bangladeshLocation": "Dhaka",
        "bangladeshPincode": "1000",
        "currentLocation": "Kolkata, West Bengal",
        "storyText": "My displacement story...",
        "storyLanguage": "english",
        "translatedText": "আমার বাস্তুচ্যুতির গল্প...",
        "isVerified": false,
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "pages": 5
    }
  }
}
```

#### Get Single Story
```http
GET /stories/:id
```

**Response:**
```json
{
  "success": true,
  "message": "Story retrieved successfully",
  "data": {
    "story": {
      "_id": "story_id",
      "userId": {
        "_id": "user_id",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "name": "John Doe",
      "phone": "+91-9876543210",
      "bangladeshLocation": "Dhaka",
      "bangladeshPincode": "1000",
      "currentLocation": "Kolkata, West Bengal",
      "storyText": "My displacement story...",
      "storyLanguage": "english",
      "translatedText": "আমার বাস্তুচ্যুতির গল্প...",
      "isVerified": false,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

#### Create Story
```http
POST /stories
```

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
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

**Response:**
```json
{
  "success": true,
  "message": "Story created successfully",
  "data": {
    "story": { /* story object */ }
  }
}
```

#### Get My Story
```http
GET /stories/my/story
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Story retrieved successfully",
  "data": {
    "story": { /* story object */ }
  }
}
```

#### Update Story
```http
PUT /stories/:id
```

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "phone": "+91-9876543210",
  "bangladeshLocation": "Dhaka",
  "bangladeshPincode": "1000",
  "currentLocation": "Kolkata, West Bengal",
  "storyText": "Updated story...",
  "storyLanguage": "english"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Story updated successfully",
  "data": {
    "story": { /* updated story object */ }
  }
}
```

#### Delete Story
```http
DELETE /stories/:id
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Story deleted successfully"
}
```

### Dashboard

#### Get Dashboard Statistics
```http
GET /dashboard/stats
```

**Response:**
```json
{
  "success": true,
  "message": "Dashboard statistics retrieved successfully",
  "data": {
    "stats": {
      "totalStories": 150,
      "totalUsers": 200,
      "storiesByCurrentLocation": [
        {
          "location": "Kolkata",
          "count": 45
        },
        {
          "location": "Delhi",
          "count": 30
        }
      ],
      "storiesByBangladeshLocation": [
        {
          "location": "Dhaka",
          "count": 60
        },
        {
          "location": "Chittagong",
          "count": 40
        }
      ],
      "storiesByLanguage": [
        {
          "language": "english",
          "count": 90
        },
        {
          "language": "bengali",
          "count": 60
        }
      ],
      "recentStories": [
        {
          "_id": "story_id",
          "name": "John Doe",
          "currentLocation": "Kolkata",
          "bangladeshLocation": "Dhaka",
          "createdAt": "2024-01-01T00:00:00.000Z"
        }
      ]
    }
  }
}
```

### Users

#### Get User Profile
```http
GET /users/profile
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "data": {
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+91-9876543210",
      "hasSubmittedStory": true
    }
  }
}
```

#### Update User Profile
```http
PUT /users/profile
```

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe Updated",
  "phone": "+91-9876543211"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User profile updated successfully",
  "data": {
    "user": { /* updated user object */ }
  }
}
```

## Error Codes

| Status Code | Description |
|------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid or missing token |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error |

## Rate Limiting

The API implements rate limiting to prevent abuse:
- Window: 15 minutes
- Max requests: 100 per window
- Applies to all `/api/` endpoints

## Validation Rules

### User Registration
- **name**: Required, max 100 characters
- **email**: Required, valid email format, unique
- **password**: Required, min 6 characters
- **phone**: Required

### Story Submission
- **name**: Required
- **phone**: Required
- **bangladeshLocation**: Required
- **bangladeshPincode**: Optional
- **currentLocation**: Required
- **storyText**: Required, max 10000 characters
- **storyLanguage**: Required, must be 'bengali' or 'english'

## Translation

Stories can be automatically translated between Bengali and English. The translation happens server-side when a story is created or updated. The translated text is stored in the `translatedText` field.

## Testing

Use tools like Postman, Thunder Client, or curl to test the API endpoints. Example curl commands:

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","phone":"+91-9876543210"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Stories
```bash
curl http://localhost:5000/api/stories?page=1&limit=10
```
