import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, User, Car, CheckCircle, AlertCircle } from 'lucide-react'
import axios from 'axios'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface AnalysisResult {
  success: boolean;
  combined_score: number;
  driver_photo: {
    overall_score: number;
    resolution_score: number;
    blur_score: number;
    brightness_score: number;
    width: number;
    height: number;
    issues: string[];
  };
  car_photo: {
    overall_score: number;
    resolution_score: number;
    blur_score: number;
    brightness_score: number;
    width: number;
    height: number;
    issues: string[];
  };
}

interface DragState {
  isDragActive: boolean;
  isDragOver: boolean;
}

function App() {
  const [driverPhoto, setDriverPhoto] = useState<File | null>(null)
  const [carPhoto, setCarPhoto] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [driverDragState, setDriverDragState] = useState<DragState>({ isDragActive: false, isDragOver: false })
  const [carDragState, setCarDragState] = useState<DragState>({ isDragActive: false, isDragOver: false })

  const validateFileType = (file: File): boolean => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    return allowedTypes.includes(file.type)
  }

  const handleFileUpload = (file: File, type: 'driver' | 'car') => {
    if (!validateFileType(file)) {
      setError('Please upload a valid image file (JPEG, PNG, or WebP)')
      return
    }

    if (type === 'driver') {
      setDriverPhoto(file)
    } else {
      setCarPhoto(file)
    }
    setResult(null)
    setError(null)
  }

  const handleDragEnter = (e: React.DragEvent, type: 'driver' | 'car') => {
    e.preventDefault()
    e.stopPropagation()
    
    if (type === 'driver') {
      setDriverDragState({ isDragActive: true, isDragOver: true })
    } else {
      setCarDragState({ isDragActive: true, isDragOver: true })
    }
  }

  const handleDragLeave = (e: React.DragEvent, type: 'driver' | 'car') => {
    e.preventDefault()
    e.stopPropagation()
    
    if (type === 'driver') {
      setDriverDragState({ isDragActive: false, isDragOver: false })
    } else {
      setCarDragState({ isDragActive: false, isDragOver: false })
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent, type: 'driver' | 'car') => {
    e.preventDefault()
    e.stopPropagation()
    
    if (type === 'driver') {
      setDriverDragState({ isDragActive: false, isDragOver: false })
    } else {
      setCarDragState({ isDragActive: false, isDragOver: false })
    }

    const files = Array.from(e.dataTransfer.files)
    const file = files[0]
    
    if (file) {
      handleFileUpload(file, type)
    }
  }

  const handleAnalyze = async () => {
    if (!driverPhoto || !carPhoto) {
      setError('Please upload both driver and car photos')
      return
    }

    setIsAnalyzing(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('driver_photo', driverPhoto)
      formData.append('car_photo', carPhoto)

      const response = await axios.post<AnalysisResult>(
        'http://127.0.0.1:8000/api/analyze',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )

      setResult(response.data)
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Analysis failed. Please try again.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getDragClasses = (dragState: DragState, hasFile: boolean) => {
    let baseClasses = "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200 "
    
    if (dragState.isDragOver) {
      baseClasses += "border-blue-500 bg-blue-50 "
    } else if (hasFile) {
      baseClasses += "border-green-400 bg-green-50 "
    } else {
      baseClasses += "border-gray-300 hover:border-blue-400 "
    }
    
    return baseClasses
  }

  const PhotoUploadArea = ({ 
    type, 
    icon: Icon, 
    title, 
    file, 
    dragState 
  }: { 
    type: 'driver' | 'car', 
    icon: typeof User, 
    title: string, 
    file: File | null, 
    dragState: DragState 
  }) => (
    <motion.div
      initial={{ opacity: 0, x: type === 'driver' ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Icon className="w-5 h-5 text-blue-600 mr-2" />
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className={getDragClasses(dragState, !!file)}
            onDragEnter={(e) => handleDragEnter(e, type)}
            onDragLeave={(e) => handleDragLeave(e, type)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, type)}
            onClick={() => document.getElementById(`${type}-upload`)?.click()}
          >
            {file ? (
              <div>
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <p className="text-sm text-gray-600 font-medium">{file.name}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            ) : (
              <div>
                <Upload className={`w-12 h-12 mx-auto mb-3 transition-colors ${
                  dragState.isDragOver ? 'text-blue-500' : 'text-gray-400'
                }`} />
                <p className={`text-sm font-medium transition-colors ${
                  dragState.isDragOver ? 'text-blue-600' : 'text-gray-600'
                }`}>
                  {dragState.isDragOver 
                    ? `Drop ${title.toLowerCase()} here` 
                    : `Drag & drop ${title.toLowerCase()} or click to browse`
                  }
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  JPEG, PNG, or WebP formats
                </p>
              </div>
            )}
          </div>
          <input
            id={`${type}-upload`}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFileUpload(file, type)
            }}
          />
        </CardContent>
      </Card>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            inDrive – Photo Trust Checker
          </h1>
          <p className="text-gray-600">
            Analyze driver and car photos for quality and trustworthiness
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <PhotoUploadArea
            type="driver"
            icon={User}
            title="Driver Photo"
            file={driverPhoto}
            dragState={driverDragState}
          />
          <PhotoUploadArea
            type="car"
            icon={Car}
            title="Car Photo"
            file={carPhoto}
            dragState={carDragState}
          />
        </div>

        {/* Analyze Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <Button
            onClick={handleAnalyze}
            disabled={!driverPhoto || !carPhoto || isAnalyzing}
            size="lg"
            className="px-8"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Photos'}
          </Button>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6"
          >
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </motion.div>
        )}

        {/* Results */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Analysis Results</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Combined Score */}
                <div className="text-center mb-6">
                  <div className={`text-4xl font-bold ${getScoreColor(result.combined_score)}`}>
                    {result.combined_score}%
                  </div>
                  <p className="text-gray-600 mt-2">Overall Trust Score</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Driver Photo Results */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center text-base">
                        <User className="w-4 h-4 mr-2" />
                        Driver Photo Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span>Overall Score:</span>
                          <span className={`font-semibold ${getScoreColor(result.driver_photo.overall_score)}`}>
                            {result.driver_photo.overall_score}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Resolution:</span>
                          <span>{result.driver_photo.resolution_score}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Clarity:</span>
                          <span>{result.driver_photo.blur_score}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Brightness:</span>
                          <span>{result.driver_photo.brightness_score}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Dimensions:</span>
                          <span>{result.driver_photo.width}×{result.driver_photo.height}</span>
                        </div>
                        {result.driver_photo.issues.length > 0 && (
                          <div className="mt-4 p-3 bg-red-50 rounded-lg">
                            <p className="font-medium text-red-700 mb-2">Issues:</p>
                            <ul className="text-red-600 text-xs space-y-1">
                              {result.driver_photo.issues.map((issue, index) => (
                                <li key={index}>• {issue}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Car Photo Results */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center text-base">
                        <Car className="w-4 h-4 mr-2" />
                        Car Photo Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span>Overall Score:</span>
                          <span className={`font-semibold ${getScoreColor(result.car_photo.overall_score)}`}>
                            {result.car_photo.overall_score}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Resolution:</span>
                          <span>{result.car_photo.resolution_score}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Clarity:</span>
                          <span>{result.car_photo.blur_score}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Brightness:</span>
                          <span>{result.car_photo.brightness_score}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Dimensions:</span>
                          <span>{result.car_photo.width}×{result.car_photo.height}</span>
                        </div>
                        {result.car_photo.issues.length > 0 && (
                          <div className="mt-4 p-3 bg-red-50 rounded-lg">
                            <p className="font-medium text-red-700 mb-2">Issues:</p>
                            <ul className="text-red-600 text-xs space-y-1">
                              {result.car_photo.issues.map((issue, index) => (
                                <li key={index}>• {issue}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default App