# Displaced Hindus Registry - Project Plan

## Project Overview
A web application to document and preserve the stories of Hindus displaced from Bangladesh to various parts of India. The platform allows users to create accounts, submit their personal stories (one per user), and view a collective dashboard of all documented experiences.

## Tech Stack

### Backend
- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens) + bcrypt
- **Translation**: Google Translate API / LibreTranslate
- **Validation**: express-validator
- **Security**: helmet, cors, rate-limiting

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: TailwindCSS + shadcn/ui components
- **State Management**: React Context API / Zustand
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios
- **Icons**: Lucide React

### DevOps & Deployment
- **Version Control**: Git
- **Environment**: dotenv
- **Deployment**: Docker containers (optional)
- **Hosting Options**: Vercel (frontend), Railway/Render (backend)

## Project Structure

```
displacedhindus/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── env.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Story.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── story.routes.js
│   │   │   └── user.routes.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── story.controller.js
│   │   │   └── user.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   ├── validation.middleware.js
│   │   │   └── error.middleware.js
│   │   ├── services/
│   │   │   └── translation.service.js
│   │   └── utils/
│   │       ├── jwt.util.js
│   │       └── response.util.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/ (shadcn components)
│   │   │   ├── layout/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── Layout.jsx
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   └── RegisterForm.jsx
│   │   │   ├── story/
│   │   │   │   ├── StoryCard.jsx
│   │   │   │   ├── StoryForm.jsx
│   │   │   │   └── StoryDetail.jsx
│   │   │   └── dashboard/
│   │   │       ├── StatsCard.jsx
│   │   │       └── MapView.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Stories.jsx
│   │   │   ├── UploadStory.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── auth.service.js
│   │   │   └── story.service.js
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   └── useStories.js
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_SCHEMA.md
│   ├── DEPLOYMENT_GUIDE.md
│   └── USER_GUIDE.md
└── README.md
```

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  phone: String (required),
  hasSubmittedStory: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

### Stories Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required, unique),
  name: String (required),
  phone: String (required),
  bangladeshLocation: String (required),
  bangladeshPincode: String,
  currentLocation: String (required),
  storyText: String (required),
  storyLanguage: String (enum: ['bengali', 'english'], required),
  translatedText: String (optional),
  isVerified: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user

### Stories
- `GET /api/stories` - Get all stories (public, paginated)
- `GET /api/stories/:id` - Get single story (public)
- `POST /api/stories` - Create story (protected, one per user)
- `GET /api/stories/my-story` - Get user's story (protected)
- `PUT /api/stories/:id` - Update story (protected, own story only)
- `DELETE /api/stories/:id` - Delete story (protected, own story only)

### Dashboard
- `GET /api/dashboard/stats` - Get statistics (total stories, locations, etc.)

### Translation
- `POST /api/translate` - Translate text between Bengali and English

## Features Breakdown

### Phase 1: Core Setup (Week 1)
- [x] Project structure setup
- [ ] Backend API skeleton with Express
- [ ] MongoDB connection setup
- [ ] User model and authentication
- [ ] Frontend React app with routing
- [ ] Basic UI components with TailwindCSS

### Phase 2: Authentication (Week 1-2)
- [ ] User registration with validation
- [ ] User login with JWT
- [ ] Protected routes (frontend & backend)
- [ ] Auth context and hooks
- [ ] Password hashing with bcrypt

### Phase 3: Story Management (Week 2-3)
- [ ] Story model and validation
- [ ] Story upload form with all fields
- [ ] One story per user enforcement
- [ ] Story listing and pagination
- [ ] Story detail view
- [ ] Edit/delete own story

### Phase 4: Dashboard (Week 3)
- [ ] Statistics calculation
- [ ] Dashboard UI with stats cards
- [ ] Location-based filtering
- [ ] Search functionality

### Phase 5: Translation (Week 3-4)
- [ ] Integration with translation API
- [ ] Language toggle in story form
- [ ] Display translated versions
- [ ] Language selector for viewing stories

### Phase 6: Polish & Deploy (Week 4)
- [ ] Error handling and validation
- [ ] Loading states and animations
- [ ] Responsive design
- [ ] Security hardening
- [ ] Documentation
- [ ] Deployment setup

## Security Considerations

1. **Authentication**
   - JWT tokens with expiration
   - HTTP-only cookies for token storage
   - Password strength validation
   - Rate limiting on auth endpoints

2. **Data Protection**
   - Input sanitization
   - XSS protection
   - CORS configuration
   - Environment variables for secrets

3. **Story Submission**
   - One story per user enforcement
   - Content length limits
   - Profanity filtering (optional)
   - Admin moderation (future feature)

## Future Enhancements

1. **Admin Panel**
   - Story verification/moderation
   - User management
   - Analytics dashboard

2. **Advanced Features**
   - Story comments/reactions
   - Photo/document uploads
   - Interactive map visualization
   - Export stories to PDF
   - Email notifications

3. **Multilingual Support**
   - Hindi translation
   - UI language switching

4. **Social Features**
   - Share stories on social media
   - Story categories/tags
   - Featured stories

## Development Timeline

- **Week 1**: Setup, authentication, basic UI
- **Week 2**: Story CRUD operations, forms
- **Week 3**: Dashboard, translation, polish
- **Week 4**: Testing, documentation, deployment

## Getting Started

See individual README files in `/backend` and `/frontend` directories for setup instructions.

## License

To be determined based on project requirements.
