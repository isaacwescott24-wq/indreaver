# inDrive – Photo Trust Checker

A photo analysis application that checks driver and car photos for quality and trustworthiness. Built with React TypeScript frontend and FastAPI backend.

## Features

- **Drag & Drop Photo Upload**: Upload driver and car photos with intuitive drag-and-drop interface
- **Photo Quality Analysis**: Analyzes resolution, blur/clarity, and brightness levels
- **Real-time Results**: Get instant feedback with detailed scores and issue identification
- **Modern UI**: Built with shadcn/ui components and TailwindCSS with smooth animations
- **Cross-platform**: Runs on Windows without Docker or complex deployment tools

## Requirements

- **Node.js**: 20.19+ or 22.12+ (required for Vite)
- **Python**: 3.11
- **Operating System**: Windows (optimized for Windows laptops)

## Project Structure

```
inDrive-Photo-Trust-Checker/
├── frontend/          # React TypeScript application
│   ├── src/
│   │   ├── App.tsx    # Main application component
│   │   └── index.css  # TailwindCSS styles
│   ├── package.json
│   └── vite.config.ts
├── backend/           # FastAPI Python application
│   └── main.py        # Backend server with photo analysis
├── requirements.txt   # Python dependencies
└── README.md         # This file
```

## Installation & Setup (Windows)

### 1. Install Node.js

1. Download Node.js 20+ from [nodejs.org](https://nodejs.org/)
2. Run the installer and follow the setup wizard
3. Verify installation by opening Command Prompt or PowerShell:
   ```cmd
   node --version
   npm --version
   ```

### 2. Install Python 3.11

1. Download Python 3.11 from [python.org](https://www.python.org/downloads/)
2. **Important**: Check "Add Python to PATH" during installation
3. Verify installation:
   ```cmd
   python --version
   pip --version
   ```

### 3. Clone/Download Project

Download the project files to your Windows machine and navigate to the project directory:
```cmd
cd path\to\inDrive-Photo-Trust-Checker
```

### 4. Set Up Backend

1. Open Command Prompt or PowerShell in the project directory
2. Create a Python virtual environment:
   ```cmd
   python -m venv venv
   ```
3. Activate the virtual environment:
   ```cmd
   venv\Scripts\activate
   ```
4. Install Python dependencies:
   ```cmd
   pip install -r requirements.txt
   ```

### 5. Set Up Frontend

1. Open a **new** Command Prompt or PowerShell window
2. Navigate to the frontend directory:
   ```cmd
   cd frontend
   ```
3. Install Node.js dependencies:
   ```cmd
   npm install
   ```

## Running the Application

### Start Backend Server

1. Open Command Prompt/PowerShell in the project root directory
2. Activate Python virtual environment:
   ```cmd
   venv\Scripts\activate
   ```
3. Navigate to backend directory and start the server:
   ```cmd
   cd backend
   uvicorn main:app --host 127.0.0.1 --port 8000 --reload
   ```
4. You should see:
   ```
   INFO:     Uvicorn running on http://127.0.0.1:8000
   INFO:     Application startup complete.
   ```

### Start Frontend Development Server

1. Open a **new** Command Prompt/PowerShell window
2. Navigate to frontend directory:
   ```cmd
   cd frontend
   ```
3. Start the development server:
   ```cmd
   npm run dev
   ```
4. You should see:
   ```
   VITE v7.x.x ready in xxxms
   ➜ Local: http://localhost:5000/
   ```

### Access the Application

1. Open your web browser
2. Navigate to: `http://localhost:5000`
3. The inDrive Photo Trust Checker interface should load

## Using the Application

1. **Upload Photos**: 
   - Drag and drop or click to select driver photo (left panel)
   - Drag and drop or click to select car photo (right panel)
   
2. **Analyze Photos**: 
   - Click the "Analyze Photos" button
   - Wait for the analysis to complete
   
3. **View Results**:
   - Overall trust score (0-100%)
   - Individual photo scores for resolution, clarity, and brightness
   - Detailed issue identification for each photo

## API Endpoints

The backend provides the following API endpoints:

- `GET /api/health` - Health check endpoint
- `POST /api/analyze` - Photo analysis endpoint (accepts driver_photo and car_photo files)

## Troubleshooting

### Common Issues

1. **Node.js version error**:
   - Ensure you have Node.js 20.19+ or 22.12+
   - Update Node.js if needed

2. **Python module not found**:
   - Make sure virtual environment is activated
   - Re-run `pip install -r requirements.txt`

3. **Port already in use**:
   - Check if another application is using ports 5000 or 8000
   - Kill the process or use different ports

4. **Frontend won't load**:
   - Ensure both backend and frontend servers are running
   - Check that backend is accessible at `http://127.0.0.1:8000/api/health`

### Stopping the Application

- **Frontend**: Press `Ctrl+C` in the frontend terminal
- **Backend**: Press `Ctrl+C` in the backend terminal
- **Deactivate Python venv**: Type `deactivate` in the backend terminal

## Technical Details

- **Frontend**: React 18, TypeScript, Vite, TailwindCSS, shadcn/ui, framer-motion
- **Backend**: FastAPI, Python 3.11, Pillow (image processing), NumPy
- **Photo Analysis**: Resolution scoring, gradient-based blur detection, brightness analysis
- **File Support**: JPEG, PNG, WebP image formats

## Development

The application is configured for development with:
- Hot reload for both frontend and backend
- CORS enabled for local development
- Detailed error messages and logging
- TypeScript type checking

For production deployment, additional configuration would be needed for build optimization and security hardening.