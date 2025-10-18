#!/bin/bash

# ANIMPLEX - Development Helper Script
# This script provides quick access to common development tasks

echo "🎬 ====================================="
echo "   ANIMPLEX - Anime Streaming Platform"
echo "   ====================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Menu
echo -e "${PURPLE}What would you like to do?${NC}"
echo ""
echo -e "${CYAN}1)${NC} Start Development Server (npm run dev)"
echo -e "${CYAN}2)${NC} Build for Production (npm run build)"
echo -e "${CYAN}3)${NC} Preview Production Build (npm run preview)"
echo -e "${CYAN}4)${NC} Run Linter (npm run lint)"
echo -e "${CYAN}5)${NC} Install Dependencies (npm install)"
echo -e "${CYAN}6)${NC} Clean Install (rm -rf node_modules && npm install)"
echo -e "${CYAN}7)${NC} View Project Structure"
echo -e "${CYAN}8)${NC} Check Package Info"
echo -e "${CYAN}9)${NC} Open Browser (http://localhost:5173)"
echo -e "${CYAN}0)${NC} Exit"
echo ""

read -p "Enter your choice [0-9]: " choice

case $choice in
    1)
        echo -e "${GREEN}🚀 Starting development server...${NC}"
        npm run dev
        ;;
    2)
        echo -e "${GREEN}📦 Building for production...${NC}"
        npm run build
        ;;
    3)
        echo -e "${GREEN}👀 Previewing production build...${NC}"
        npm run preview
        ;;
    4)
        echo -e "${GREEN}🔍 Running linter...${NC}"
        npm run lint
        ;;
    5)
        echo -e "${GREEN}📥 Installing dependencies...${NC}"
        npm install
        ;;
    6)
        echo -e "${YELLOW}🧹 Cleaning and reinstalling...${NC}"
        rm -rf node_modules package-lock.json
        npm install
        ;;
    7)
        echo -e "${BLUE}📁 Project Structure:${NC}"
        tree -L 3 -I 'node_modules|dist'
        ;;
    8)
        echo -e "${BLUE}📋 Package Information:${NC}"
        cat package.json | grep -E '"name"|"version"|"dependencies"' -A 10
        ;;
    9)
        echo -e "${GREEN}🌐 Opening browser...${NC}"
        xdg-open http://localhost:5173 2>/dev/null || open http://localhost:5173 2>/dev/null || echo "Please open http://localhost:5173 manually"
        ;;
    0)
        echo -e "${PURPLE}👋 Goodbye!${NC}"
        exit 0
        ;;
    *)
        echo -e "${RED}❌ Invalid choice. Please try again.${NC}"
        ;;
esac
