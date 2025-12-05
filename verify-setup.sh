#!/bin/bash

# Fire Guard - Setup Verification Script
# This script verifies that all necessary files and configurations are in place

echo "🔍 Fire Guard Setup Verification"
echo "================================="
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check counter
PASSED=0
FAILED=0

check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
        ((PASSED++))
    else
        echo -e "${RED}✗${NC} $1 (missing)"
        ((FAILED++))
    fi
}

check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1/"
        ((PASSED++))
    else
        echo -e "${RED}✗${NC} $1/ (missing)"
        ((FAILED++))
    fi
}

echo "📁 Checking Core Configuration Files..."
check_file "package.json"
check_file "tsconfig.json"
check_file "next.config.js"
check_file "tailwind.config.ts"
check_file "postcss.config.js"
check_file "components.json"
echo ""

echo "🔧 Checking Code Quality Files..."
check_file ".eslintrc.json"
check_file ".prettierrc"
check_file ".editorconfig"
echo ""

echo "🌍 Checking Environment Files..."
check_file ".env"
check_file ".env.example"
echo ""

echo "🐳 Checking Docker Files..."
check_file "docker-compose.yml"
check_file "Dockerfile"
check_file ".dockerignore"
echo ""

echo "🗄️ Checking Database Files..."
check_file "prisma/schema.prisma"
check_file "prisma/seed.ts"
echo ""

echo "🔐 Checking Authentication Files..."
check_file "src/lib/auth.ts"
check_file "src/lib/db.ts"
check_file "middleware.ts"
check_file "src/types/next-auth.d.ts"
echo ""

echo "📦 Checking Source Directories..."
check_dir "src/app"
check_dir "src/components"
check_dir "src/lib"
check_dir "src/hooks"
check_dir "src/types"
echo ""

echo "📄 Checking Essential Source Files..."
check_file "src/app/layout.tsx"
check_file "src/app/page.tsx"
check_file "src/app/globals.css"
check_file "src/components/providers.tsx"
check_file "src/lib/utils.ts"
echo ""

echo "📚 Checking Documentation..."
check_file "README.md"
check_file "SETUP.md"
check_file "QUICKSTART.md"
check_file "PROJECT_SUMMARY.md"
check_file "CHECKLIST.md"
echo ""

echo "================================="
echo "Verification Complete!"
echo ""
echo -e "Passed: ${GREEN}$PASSED${NC}"
if [ $FAILED -gt 0 ]; then
    echo -e "Failed: ${RED}$FAILED${NC}"
else
    echo -e "Failed: ${GREEN}0${NC}"
fi
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✅ All files are present!${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Run: npm install"
    echo "2. Run: docker-compose up -d"
    echo "3. Run: npm run db:push"
    echo "4. Run: npm run db:seed"
    echo "5. Run: npm run dev"
    echo ""
    echo "Visit: http://localhost:3000"
else
    echo -e "${RED}❌ Some files are missing!${NC}"
    echo "Please check the setup and try again."
fi
