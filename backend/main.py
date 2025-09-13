from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn
from PIL import Image
import io
import numpy as np
from typing import List, Dict, Any
import os
from datetime import datetime, timezone

app = FastAPI(title="inDrive Photo Trust Checker", version="1.0.0")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5000", "http://127.0.0.1:5000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def analyze_photo_quality(image_bytes: bytes) -> Dict[str, Any]:
    """Analyze photo quality: resolution, blur, brightness"""
    try:
        # Load image with PIL
        pil_image = Image.open(io.BytesIO(image_bytes))
        width, height = pil_image.size
        
        # Analyze resolution
        resolution_score = min(100, (width * height) / 10000)  # Score based on megapixels
        
        # Convert to grayscale for blur and brightness analysis
        gray = np.array(pil_image.convert('L'), dtype=np.float32)
        
        # Analyze blur using gradient-based sharpness measure
        gx, gy = np.gradient(gray)
        grad_mag = np.hypot(gx, gy)
        blur_variance = grad_mag.var()
        blur_score = min(100, blur_variance / 100)  # Normalize blur score
        
        # Analyze brightness
        brightness = gray.mean()
        brightness_score = 100 - abs(brightness - 128) / 128 * 100  # Optimal around 128
        
        # Calculate overall score
        overall_score = (resolution_score + blur_score + brightness_score) / 3
        
        # Determine issues
        issues = []
        if resolution_score < 30:
            issues.append("Low resolution")
        if blur_score < 30:
            issues.append("Image is blurry")
        if brightness_score < 50:
            if brightness < 64:
                issues.append("Image too dark")
            else:
                issues.append("Image too bright")
        
        return {
            "overall_score": round(overall_score, 1),
            "resolution_score": round(resolution_score, 1),
            "blur_score": round(blur_score, 1),
            "brightness_score": round(brightness_score, 1),
            "width": width,
            "height": height,
            "issues": issues
        }
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error analyzing image: {str(e)}")

@app.post("/api/analyze")
async def analyze_photos(
    driver_photo: UploadFile = File(...),
    car_photo: UploadFile = File(...)
):
    """Analyze driver and car photos for quality metrics"""
    
    # Validate file types
    allowed_types = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
    
    if driver_photo.content_type not in allowed_types:
        raise HTTPException(status_code=400, detail="Driver photo must be JPEG, PNG, or WebP")
    
    if car_photo.content_type not in allowed_types:
        raise HTTPException(status_code=400, detail="Car photo must be JPEG, PNG, or WebP")
    
    try:
        # Read photo data
        driver_bytes = await driver_photo.read()
        car_bytes = await car_photo.read()
        
        # Analyze both photos
        driver_analysis = analyze_photo_quality(driver_bytes)
        car_analysis = analyze_photo_quality(car_bytes)
        
        # Calculate combined trust score
        combined_score = (driver_analysis["overall_score"] + car_analysis["overall_score"]) / 2
        
        return {
            "success": True,
            "combined_score": round(combined_score, 1),
            "driver_photo": driver_analysis,
            "car_photo": car_analysis,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
    
    except HTTPException:
        # Re-raise HTTPExceptions (like 400 errors from analyze_photo_quality)
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "inDrive Photo Trust Checker"}

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000, reload=True)