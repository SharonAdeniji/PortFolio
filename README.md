# SharonOS Portfolio

A warm, human personal portfolio designed as a desktop operating system. Built with React, TypeScript, Vite, Node.js, Express, and MongoDB.

## Features

### Desktop Environment
- **Boot Screen**: Animated welcome sequence with progress bar (3-second duration)
- **Draggable Windows**: Click and drag windows by title bar on desktop
- **Resizable Windows**: Resize from bottom-right corner
- **Window Management**: Minimize, maximize, close buttons
- **Taskbar**: Shows running apps, system time/date, Start menu
- **Desktop Icons**: 8 app icons with double-click to open
- **Context Menu**: Right-click for quick options

### Applications
- **About**: Two-column layout with bio, story, values, fun facts
- **Projects**: File explorer-style interface with grid/list views, filtering by category
- **Skills**: System specs style display with skill groups and proficiency dots
- **Contact**: Email-style form with success state
- **Terminal**: Working fake terminal with 12+ commands
- **Photography**: Masonry photo gallery with lightbox
- **Admin Panel**: Full CMS for managing projects and messages (password protected)

### Mobile Responsive
- Below 768px: Full-screen apps instead of floating windows
- Home screen with 4×2 app grid
- Swipe-right to close apps
- Touch-friendly interface
- Taskbar with Home button

### Backend
- **REST API**: Express.js with CORS, JWT auth, file uploads
- **Database**: MongoDB with Mongoose models
- **Admin Routes**: Protected endpoints for project and message management
- **File Uploads**: Multer integration for project images

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS + custom theme
- Framer Motion (animations)
- Zustand (state management)
- Lucide React (icons)
- Axios (HTTP client)

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT for authentication
- Bcryptjs for password hashing
- Multer for file uploads
- CORS for cross-origin requests

## Getting Started

### Prerequisites
- Node.js 16+ (18+ recommended)
- MongoDB (local or Atlas)
- Git

### Frontend Setup

1. **Clone and Install**
   ```bash
   git clone <your-repo>
   cd portfolio
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local - set VITE_API_URL
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   # Opens at http://localhost:5173
   ```

4. **Build for Production**
   ```bash
   npm run build
   npm run preview
   ```

### Backend Setup

1. **Navigate to Backend**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env:
   # - MONGODB_URI: your MongoDB connection string
   # - JWT_SECRET: generate random string
   # - PORT: 5000 (default)
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   # Starts at http://localhost:5000
   ```

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── desktop/       # Desktop environment
│   │   ├── windows/       # Window system
│   │   ├── taskbar/       # Taskbar & Start Menu
│   │   └── mobile/        # Mobile home screen
│   ├── apps/              # Application windows
│   │   ├── AboutApp/
│   │   ├── ProjectsApp/
│   │   ├── SkillsApp/
│   │   ├── ContactApp/
│   │   ├── TerminalApp/
│   │   ├── PhotosApp/
│   │   └── AdminApp/
│   ├── store/             # Zustand state stores
│   ├── services/          # API client
│   ├── config/            # Configuration
│   └── data/              # Static data
├── backend/
│   ├── src/
│   │   ├── controllers/   # Route handlers
│   │   ├── models/        # MongoDB schemas
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth, uploads, etc
│   │   └── config/        # Database config
│   └── server.ts          # Express app entry
└── public/                # Static assets
```

## Design System

### Colors (Earth Tones)
- **Sand**: `#E8DCC8` - backgrounds, accents
- **Clay**: `#C4956A` - active elements, buttons
- **Bark**: `#7A5C3E` - headers, borders
- **Soil**: `#4A3728` - dark backgrounds, text
- **Moss**: `#6B7B4F` - success, highlights
- **Stone**: `#9E9488` - muted UI, disabled
- **Cream**: `#F5EFE6` - window backgrounds
- **Terracotta**: `#B85C38` - hover, danger
- **Parchment**: `#DDD0BC` - secondary surfaces

### Typography
- **Display**: Playfair Display (headings, logo)
- **UI**: IBM Plex Mono (labels, terminal, code)
- **Body**: Lora (content, documents)

## API Documentation

### Public Endpoints

**Projects**
- `GET /api/projects` - Get all projects (supports ?featured=true)
- `GET /api/projects/:id` - Get single project

**Messages**
- `POST /api/messages` - Submit contact form

**Health**
- `GET /api/health` - Server status check

### Protected Endpoints (Require JWT)

**Projects (Admin)**
- `POST /api/projects` - Create project (multipart/form-data)
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

**Messages (Admin)**
- `GET /api/messages` - List all messages
- `PATCH /api/messages/:id/read` - Mark as read

**Auth**
- `POST /api/auth/login` - Get JWT token
- `GET /api/auth/me` - Get current user

## Terminal Commands

Type these in the Terminal app:
- `help` - List all available commands
- `about` - Personal bio
- `projects` - View projects
- `skills` - View skill breakdown
- `contact` - Contact information
- `whoami` - Current user
- `date` - Current date/time
- `echo [text]` - Echo text back
- `ls` - List files
- `open [app]` - Open app window
- `weather` - Fake weather
- `admin` - Access admin panel
- `clear` - Clear terminal

## Admin Panel

**Access**: Type `admin` in Terminal, enter password (default: "admin")

**Features**:
- Manage projects (add, edit, delete, upload images)
- View contact messages
- Mark messages as read
- System settings & status

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

**Quick Summary**:
1. Frontend: Deploy to Vercel
2. Backend: Deploy to Railway
3. Database: MongoDB Atlas
4. Set environment variables on each platform

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **Frontend**: <100KB gzipped
- **First Load**: ~2 seconds
- **Lighthouse Score**: 90+ (desktop), 85+ (mobile)
- **API Response**: <500ms average

## License

MIT License - Feel free to use this portfolio as a template!

## Contributing

Improvements welcome! For major changes, open an issue first.

## Contact

- Email: sharon@example.com
- GitHub: github.com/sharon
- Portfolio: your-portfolio.vercel.app
