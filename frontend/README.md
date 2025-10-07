# Displaced Hindus Registry - Frontend

React frontend application for the Displaced Hindus Registry.

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Routing
- **TailwindCSS** - Styling
- **shadcn/ui** - UI components
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **Zustand** - State management
- **Lucide React** - Icons
- **Sonner** - Toast notifications

## Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:5000`

## Installation

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

4. **Start the development server**
```bash
npm run dev
```

The application will start on `http://localhost:5173`

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── button.jsx
│   │   │   ├── card.jsx
│   │   │   ├── input.jsx
│   │   │   ├── label.jsx
│   │   │   ├── textarea.jsx
│   │   │   └── select.jsx
│   │   └── layout/          # Layout components
│   │       ├── Header.jsx
│   │       ├── Footer.jsx
│   │       └── Layout.jsx
│   ├── pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Stories.jsx
│   │   ├── StoryDetail.jsx
│   │   └── UploadStory.jsx
│   ├── context/             # React context
│   │   └── AuthContext.jsx
│   ├── services/            # API services
│   │   ├── api.js
│   │   ├── auth.service.js
│   │   ├── story.service.js
│   │   └── dashboard.service.js
│   ├── hooks/               # Custom hooks
│   │   └── useAuth.js
│   ├── lib/                 # Utilities
│   │   └── utils.js
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── package.json
└── README.md
```

## Features

### Pages

1. **Home Page** (`/`)
   - Hero section with call-to-action
   - Features overview
   - How it works section

2. **Dashboard** (`/dashboard`)
   - Statistics overview
   - Top locations (current and Bangladesh)
   - Recent stories
   - Language distribution

3. **Stories** (`/stories`)
   - List of all stories with pagination
   - Search and filter by location
   - Story cards with preview

4. **Story Detail** (`/stories/:id`)
   - Full story view
   - Translation toggle
   - Contact information
   - Location details

5. **Upload Story** (`/upload-story`)
   - Story submission form
   - Auto-filled user information
   - Language selection (Bengali/English)
   - Edit/delete existing story
   - One story per user enforcement

6. **Login** (`/login`)
   - User authentication
   - Form validation

7. **Register** (`/register`)
   - New user registration
   - Password confirmation
   - Input validation

### Components

#### UI Components (shadcn/ui style)
- Button - Multiple variants and sizes
- Card - Content containers
- Input - Form inputs
- Label - Form labels
- Textarea - Multi-line text input
- Select - Dropdown selection

#### Layout Components
- Header - Navigation with auth state
- Footer - Site information and links
- Layout - Page wrapper

### Authentication

The app uses JWT-based authentication with the following features:
- Protected routes
- Token storage in localStorage
- Automatic token refresh
- Redirect on unauthorized access

### State Management

- **AuthContext** - Global authentication state
- **useAuth hook** - Access auth state and methods
- Local component state for UI interactions

### API Integration

All API calls are handled through service files:
- `auth.service.js` - Authentication endpoints
- `story.service.js` - Story CRUD operations
- `dashboard.service.js` - Dashboard statistics

### Styling

- **TailwindCSS** - Utility-first CSS framework
- **CSS Variables** - Theme customization
- **Responsive Design** - Mobile-first approach
- **Dark Mode Ready** - CSS variables support dark theme

## Environment Variables

```env
VITE_API_URL=http://localhost:5000/api
```

## Building for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

The build output will be in the `dist/` directory.

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist/` folder
3. Configure environment variables
4. Set up redirects for SPA routing

### Manual Deployment

1. Build: `npm run build`
2. Upload `dist/` folder to your hosting
3. Configure server for SPA routing
4. Set environment variables

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

### Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Update navigation in `src/components/layout/Header.jsx`

### Adding New UI Components

1. Create component in `src/components/ui/`
2. Follow shadcn/ui patterns
3. Use Tailwind classes for styling

### API Integration

1. Add service methods in appropriate service file
2. Use the `api` instance from `src/services/api.js`
3. Handle errors with try-catch
4. Show user feedback with toast notifications

## Troubleshooting

### Port Already in Use

If port 5173 is already in use:
```bash
# Kill the process using the port
npx kill-port 5173

# Or use a different port
npm run dev -- --port 3000
```

### API Connection Issues

1. Ensure backend is running on `http://localhost:5000`
2. Check CORS configuration in backend
3. Verify `.env` file has correct API URL

### Build Errors

1. Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

2. Clear Vite cache:
```bash
rm -rf node_modules/.vite
```

## License

[To be determined]
