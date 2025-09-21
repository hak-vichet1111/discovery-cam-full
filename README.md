# Discover Cambodia

A full-stack web application showcasing Cambodia's attractions, built with React (Vite + TypeScript + Tailwind CSS) frontend and Go backend with MySQL database.

## Features

- 🏛️ Explore Cambodia's famous temples and cultural sites
- 🏖️ Discover pristine beaches and natural attractions
- 🍜 Find authentic Cambodian cuisine and street food
- 🔍 Search and filter attractions by category
- ⭐ Rate and review attractions
- 📱 Responsive design for all devices

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Lucide React** for icons

### Backend
- **Go** with Gin web framework
- **MySQL** database
- **RESTful API** design

## Project Structure

```
discover-cambodia/
├── discover-cambodia-frontend/     # React frontend
│   ├── src/
│   │   ├── App.tsx                 # Main application component
│   │   ├── index.css               # Tailwind CSS styles
│   │   └── main.tsx                # Application entry point
│   ├── tailwind.config.js          # Tailwind configuration
│   └── package.json                # Frontend dependencies
├── discover-cambodia-backend/      # Go backend
│   ├── main.go                     # Application entry point
│   ├── config.env                  # Environment configuration
│   ├── setup.sql                   # Database setup script
│   ├── database/                   # Database connection and setup
│   ├── handlers/                   # API route handlers
│   ├── models/                     # Data models
│   └── go.mod                      # Go dependencies
└── README.md                       # This file
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Go 1.19+
- MySQL 8.0+

### Database Setup

1. Start MySQL service
2. Create the database and tables:
   ```bash
   mysql -u root -p < discover-cambodia-backend/setup.sql
   ```

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd discover-cambodia-backend
   ```

2. Install Go dependencies:
   ```bash
   go mod tidy
   ```

3. Update the database configuration in `config.env` if needed:
   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=discover_cambodia
   PORT=8080
   ```

4. Run the backend server:
   ```bash
   go run main.go
   ```

   The API will be available at `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd discover-cambodia-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173`

## API Endpoints

- `GET /api/attractions` - Get all attractions
- `GET /api/attractions/:id` - Get a specific attraction
- `POST /api/attractions` - Create a new attraction
- `PUT /api/attractions/:id` - Update an attraction
- `DELETE /api/attractions/:id` - Delete an attraction
- `GET /api/attractions/category/:category` - Get attractions by category
- `GET /api/attractions/search?q=term` - Search attractions
- `GET /health` - Health check

## Sample Data

The application comes with sample data including:

- **Temples**: Angkor Wat, Bayon Temple
- **Nature**: Koh Rong Island, Tonle Sap Lake
- **Culture**: Phnom Penh Royal Palace, Killing Fields
- **Food**: Cambodian Street Food, Kep Crab Market

## Development

### Frontend Development

The frontend uses Vite for fast development with hot module replacement. All components are built with TypeScript and styled with Tailwind CSS.

### Backend Development

The backend uses Gin for HTTP routing and includes:
- Database connection management
- CRUD operations for attractions
- Search and filtering functionality
- CORS configuration for frontend integration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
