# inDrive Photo Trust Checker

## Overview

A photo analysis application designed to evaluate driver and car photos for quality and trustworthiness. The system uses computer vision techniques to analyze photo resolution, clarity, and brightness, providing real-time feedback to help ensure submitted photos meet quality standards. Built as a modern web application with a React TypeScript frontend and FastAPI Python backend, optimized for Windows deployment without Docker dependencies.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18+ with TypeScript for type safety and modern development practices
- **Build Tool**: Vite for fast development and optimized builds
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: TailwindCSS v4 with custom design system and CSS variables
- **Animations**: Framer Motion for smooth user interactions and transitions
- **HTTP Client**: Axios for API communication with the backend
- **Development Server**: Configured to run on port 5000 with host binding for cross-platform compatibility

### Backend Architecture
- **Framework**: FastAPI for high-performance async API development
- **Image Processing**: PIL (Python Imaging Library) for image manipulation and analysis
- **Computer Vision**: NumPy for numerical computations and gradient-based blur detection
- **CORS**: Configured to allow frontend communication from multiple localhost ports
- **File Upload**: Multipart form handling for photo uploads
- **Analysis Engine**: Custom algorithms for resolution, blur, and brightness scoring

### Photo Analysis System
- **Resolution Analysis**: Megapixel-based scoring system with normalization
- **Blur Detection**: Gradient magnitude variance calculation for sharpness measurement
- **Brightness Evaluation**: Mean luminance analysis with optimal range targeting
- **Combined Scoring**: Weighted average of all quality metrics
- **Issue Detection**: Automatic identification of quality problems with descriptive feedback

### Development Workflow
- **TypeScript Configuration**: Strict type checking with modern ES2022+ features
- **Code Quality**: ESLint with React-specific rules and TypeScript integration
- **Path Aliases**: Configured @ alias for clean import statements
- **Hot Module Replacement**: Vite HMR for instant development feedback

### Cross-Platform Compatibility
- **Windows Optimization**: Direct Node.js and Python execution without containerization
- **Port Configuration**: Frontend on 5000, backend compatibility with standard FastAPI ports
- **File System**: Standard file upload handling without Docker volume requirements

## External Dependencies

### Frontend Dependencies
- **React Ecosystem**: React 19, React DOM for modern UI development
- **UI Framework**: Radix UI primitives (@radix-ui/react-slot) for accessible components
- **Styling System**: TailwindCSS v4 with forms plugin and animation utilities
- **Build Tools**: Vite, TypeScript compiler, PostCSS with Autoprefixer
- **Utilities**: clsx and tailwind-merge for conditional styling, class-variance-authority for component variants
- **Icons**: Lucide React for consistent iconography
- **HTTP Client**: Axios for API requests

### Backend Dependencies
- **Web Framework**: FastAPI 0.104.1 for API development
- **ASGI Server**: Uvicorn with standard extras for production-ready serving
- **Image Processing**: Pillow (PIL) 10.1.0 for image manipulation
- **Numerical Computing**: NumPy 1.25.2 for mathematical operations
- **File Handling**: python-multipart for form data processing

### Development Tools
- **Linting**: ESLint with TypeScript and React plugins
- **Type Checking**: TypeScript 5.8+ with strict configuration
- **Package Management**: npm for frontend, pip for backend dependencies

### Runtime Requirements
- **Node.js**: Version 20.19+ or 22.12+ for Vite compatibility
- **Python**: Version 3.11 for backend services
- **Operating System**: Windows-optimized setup without Docker requirements