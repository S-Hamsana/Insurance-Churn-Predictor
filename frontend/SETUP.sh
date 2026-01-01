#!/bin/bash
# Quick Start Guide for Insurance Churn Prediction Dashboard

echo "🚀 Insurance Churn Prediction Dashboard - Setup Guide"
echo "======================================================"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    if [ $? -eq 0 ]; then
        echo "✅ Dependencies installed successfully"
    else
        echo "❌ Failed to install dependencies"
        exit 1
    fi
else
    echo "✅ Dependencies already installed"
fi

echo ""
echo "📁 Project Structure:"
echo "--------------------"
echo "src/"
echo "├── components/      (Navbar, Sidebar, Footer)"
echo "├── pages/          (5 main pages)"
echo "├── services/       (API integration)"
echo "├── context/        (Global state)"
echo "└── App.tsx         (Main router)"

echo ""
echo "🎨 Pages:"
echo "--------"
echo "1. Login Page      - Admin authentication UI"
echo "2. Dashboard       - Key metrics overview"
echo "3. Upload CSV      - File upload with API integration"
echo "4. Predictions     - Table with search, filter, pagination"
echo "5. Analytics       - Recharts visualizations"

echo ""
echo "🔧 Available Commands:"
echo "--------------------"
echo "npm run dev        → Start development server (http://localhost:5174)"
echo "npm run build      → Build for production"
echo "npm run preview    → Preview production build"
echo "npm run lint       → Run ESLint"

echo ""
echo "⚡ Quick Start:"
echo "-------------"
echo "1. Start dev server: npm run dev"
echo "2. Open browser: http://localhost:5174"
echo "3. Login with any credentials"
echo "4. Upload a CSV file to get predictions"
echo "5. View results in Predictions & Analytics pages"

echo ""
echo "📤 Backend Setup:"
echo "---------------"
echo "Backend must be running at http://localhost:8000"
echo "Expected endpoint: POST /predict"
echo ""
echo "CSV Columns Required:"
echo "- customer_id (string)"
echo "- age (number)"
echo "- vehicle_type (string)"
echo "- policy_package (string)"
echo "- premium_amount (number)"
echo "- tenure_years (number)"

echo ""
echo "✨ Features:"
echo "-----------"
echo "✓ Responsive design (mobile, tablet, desktop)"
echo "✓ Global state management (React Context)"
echo "✓ Axios API integration"
echo "✓ Recharts visualization"
echo "✓ Full TypeScript implementation"
echo "✓ Tailwind CSS styling"
echo "✓ Professional enterprise UI"

echo ""
echo "🎯 Perfect For:"
echo "--------------"
echo "→ Technical interviews"
echo "→ Research paper screenshots"
echo "→ College final year projects"
echo "→ Portfolio demonstration"

echo ""
echo "📚 Documentation:"
echo "---------------"
echo "See PROJECT_DOCUMENTATION.md for complete details"
echo "See README.md for quick overview"

echo ""
echo "🚀 Ready to go! Run: npm run dev"
echo ""
