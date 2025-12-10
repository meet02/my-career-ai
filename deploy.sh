#!/bin/bash

# Quick Deployment Script for My Career Chat Website
# This script helps you deploy to Vercel quickly

echo "🚀 My Career Chat - Deployment Helper"
echo "======================================"
echo ""

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
    echo "✅ Vercel CLI installed!"
    echo ""
fi

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "⚠️  Git not initialized. Initializing..."
    git init
    echo "✅ Git initialized"
    echo ""
fi

# Check if build works
echo "🔨 Testing build..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🌐 Deploying to Vercel..."
    echo "   (You'll be prompted to login if not already logged in)"
    echo ""
    vercel --prod
else
    echo "❌ Build failed! Please fix errors before deploying."
    exit 1
fi

