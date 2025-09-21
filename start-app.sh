#!/bin/bash

echo "🇰🇭 Starting Discover Cambodia Application..."
echo ""

# Function to check if a port is in use
check_port() {
    lsof -i :$1 > /dev/null 2>&1
}

# Start backend if not running
if ! check_port 8080; then
    echo "🚀 Starting Go backend server..."
    cd discover-cambodia-backend
    go run main.go &
    BACKEND_PID=$!
    echo "Backend started with PID: $BACKEND_PID"
    cd ..
else
    echo "✅ Backend already running on port 8080"
fi

# Wait a moment for backend to start
sleep 2

# Start frontend if not running
if ! check_port 5173; then
    echo "🎨 Starting React frontend server..."
    cd discover-cambodia-frontend
    npm run dev &
    FRONTEND_PID=$!
    echo "Frontend started with PID: $FRONTEND_PID"
    cd ..
else
    echo "✅ Frontend already running on port 5173"
fi

echo ""
echo "🌐 Application URLs:"
echo "   Frontend: http://localhost:5173"
echo "   Backend API: http://localhost:8080"
echo "   Health Check: http://localhost:8080/health"
echo ""
echo "📊 API Endpoints:"
echo "   GET /api/attractions - Get all attractions"
echo "   GET /api/attractions/:id - Get specific attraction"
echo "   GET /api/attractions/category/:category - Filter by category"
echo "   GET /api/attractions/search?q=term - Search attractions"
echo ""
echo "🛑 To stop servers, press Ctrl+C or run:"
echo "   kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true"
echo ""

# Keep script running
wait
