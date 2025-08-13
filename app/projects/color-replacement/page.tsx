"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Download, Upload, Code, Eye, RefreshCw } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function ColorReplacementPage() {
  const [sourceImage, setSourceImage] = useState<string | null>(null)
  const [resultImage, setResultImage] = useState<string | null>(null)
  const [targetColor, setTargetColor] = useState("#ff0000") // Default red
  const [replacementColor, setReplacementColor] = useState("#00ff00") // Default green
  const [tolerance, setTolerance] = useState([30]) // Default tolerance
  const [isProcessing, setIsProcessing] = useState(false)
  const [activeTab, setActiveTab] = useState("demo")

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setSourceImage(result)
      setResultImage(null) // Reset result when new image is uploaded
    }
    reader.readAsDataURL(file)
  }

  // Trigger file input click
  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  // Convert RGB to HSV
  const rgbToHsv = (r: number, g: number, b: number) => {
    r /= 255
    g /= 255
    b /= 255

    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    let h = 0
    let s = 0
    const v = max

    const d = max - min
    s = max === 0 ? 0 : d / max

    if (max === min) {
      h = 0 // achromatic
    } else {
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0)
          break
        case g:
          h = (b - r) / d + 2
          break
        case b:
          h = (r - g) / d + 4
          break
      }
      h /= 6
    }

    return { h: h * 180, s: s * 255, v: v * 255 }
  }

  // Convert HSV to RGB
  const hsvToRgb = (h: number, s: number, v: number) => {
    h /= 180
    s /= 255
    v /= 255

    let r = 0
    let g = 0
    let b = 0

    const i = Math.floor(h * 6)
    const f = h * 6 - i
    const p = v * (1 - s)
    const q = v * (1 - f * s)
    const t = v * (1 - (1 - f) * s)

    switch (i % 6) {
      case 0:
        r = v
        g = t
        b = p
        break
      case 1:
        r = q
        g = v
        b = p
        break
      case 2:
        r = p
        g = v
        b = t
        break
      case 3:
        r = p
        g = q
        b = v
        break
      case 4:
        r = t
        g = p
        b = v
        break
      case 5:
        r = v
        g = p
        b = q
        break
    }

    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255),
    }
  }

  // Convert hex color to RGB
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: Number.parseInt(result[1], 16),
          g: Number.parseInt(result[2], 16),
          b: Number.parseInt(result[3], 16),
        }
      : null
  }

  // Process the image to replace colors using HSV color space
  const processImage = () => {
    if (!sourceImage) return

    setIsProcessing(true)

    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext("2d")
      if (!ctx) return

      // Set canvas dimensions to match image
      canvas.width = img.width
      canvas.height = img.height

      // Draw the original image
      ctx.drawImage(img, 0, 0)

      // Get image data
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data

      // Convert hex colors to RGB
      const targetRGB = hexToRgb(targetColor)
      const replacementRGB = hexToRgb(replacementColor)

      if (!targetRGB || !replacementRGB) return

      // Convert target RGB to HSV
      const targetHSV = rgbToHsv(targetRGB.r, targetRGB.g, targetRGB.b)

      // Define lower and upper bounds for the HSV color range
      const lowerH = Math.max(0, targetHSV.h - tolerance[0])
      const upperH = Math.min(180, targetHSV.h + tolerance[0])

      // Replace colors
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]

        // Convert pixel RGB to HSV
        const pixelHSV = rgbToHsv(r, g, b)

        // Check if pixel is within the target color range
        // We need to handle the case where the hue wraps around (e.g., red is both 0 and 180)
        let inRange = false
        if (lowerH <= upperH) {
          inRange = pixelHSV.h >= lowerH && pixelHSV.h <= upperH
        } else {
          inRange = pixelHSV.h >= lowerH || pixelHSV.h <= upperH
        }

        // Additional check for saturation and value to avoid replacing very dark or very light colors
        inRange = inRange && pixelHSV.s > 50 && pixelHSV.v > 50

        // Replace color if in range
        if (inRange) {
          data[i] = replacementRGB.r
          data[i + 1] = replacementRGB.g
          data[i + 2] = replacementRGB.b
        }
      }

      // Put the modified image data back
      ctx.putImageData(imageData, 0, 0)

      // Convert canvas to data URL
      setResultImage(canvas.toDataURL("image/png"))
      setIsProcessing(false)
    }

    img.src = sourceImage
  }

  // Download the processed image
  const downloadImage = () => {
    if (!resultImage) return

    const link = document.createElement("a")
    link.href = resultImage
    link.download = "modified_image.png"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Reset the tool
  const resetTool = () => {
    setSourceImage(null)
    setResultImage(null)
    setTargetColor("#ff0000")
    setReplacementColor("#00ff00")
    setTolerance([30])
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/80 pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center text-teal-500 hover:text-teal-600 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Link>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
            Color Replacement in Image
          </h1>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            Effortlessly replace colors in your image and transform it into a new look. Upload an image, select the
            color you want to replace, choose a new color, adjust the tolerance, and see the results in real-time.
          </p>
        </motion.div>

        <Tabs defaultValue="demo" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 w-[200px] mb-8">
            <TabsTrigger value="demo" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Demo
            </TabsTrigger>
            <TabsTrigger value="code" className="flex items-center gap-2">
              <Code className="h-4 w-4" />
              Code
            </TabsTrigger>
          </TabsList>

          <TabsContent value="demo" className="mt-0">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border-teal-500/20 shadow-lg shadow-teal-500/5">
                <CardHeader>
                  <CardTitle className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                    Upload & Configure
                  </CardTitle>
                  <CardDescription>Upload an image and set your color replacement parameters</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4">
                    <div
                      className="flex flex-col items-center justify-center border-2 border-dashed border-teal-500/30 rounded-lg p-8 h-48 cursor-pointer hover:bg-teal-500/5 transition-colors"
                      onClick={handleUploadClick}
                    >
                      {sourceImage ? (
                        <img
                          src={sourceImage || "/placeholder.svg"}
                          alt="Source"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <div className="flex flex-col items-center text-center">
                          <Upload className="h-10 w-10 text-teal-500 mb-2" />
                          <p className="text-sm text-muted-foreground">Click to upload an image</p>
                          <p className="text-xs text-muted-foreground mt-1">PNG, JPG or GIF</p>
                        </div>
                      )}
                    </div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>

                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="targetColor">Target Color (to replace)</Label>
                      <div className="flex gap-2">
                        <div className="w-10 h-10 rounded-md border" style={{ backgroundColor: targetColor }} />
                        <Input
                          id="targetColor"
                          type="color"
                          value={targetColor}
                          onChange={(e) => setTargetColor(e.target.value)}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="replacementColor">Replacement Color</Label>
                      <div className="flex gap-2">
                        <div className="w-10 h-10 rounded-md border" style={{ backgroundColor: replacementColor }} />
                        <Input
                          id="replacementColor"
                          type="color"
                          value={replacementColor}
                          onChange={(e) => setReplacementColor(e.target.value)}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <div className="flex justify-between">
                        <Label htmlFor="tolerance">Color Tolerance</Label>
                        <span className="text-sm text-muted-foreground">{tolerance[0]}</span>
                      </div>
                      <Slider
                        id="tolerance"
                        min={0}
                        max={100}
                        step={1}
                        value={tolerance}
                        onValueChange={setTolerance}
                      />
                      <p className="text-xs text-muted-foreground">Higher tolerance will replace more similar colors</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={processImage}
                      disabled={!sourceImage || isProcessing}
                      className="bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white border-none flex-1"
                    >
                      {isProcessing ? "Processing..." : "Replace Color"}
                    </Button>
                    <Button variant="outline" onClick={resetTool} className="border-teal-500/30 hover:bg-teal-500/10">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border-teal-500/20 shadow-lg shadow-teal-500/5">
                <CardHeader>
                  <CardTitle className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                    Result
                  </CardTitle>
                  <CardDescription>Preview the color-replaced image</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col items-center justify-center border-2 border-dashed border-teal-500/30 rounded-lg p-4 min-h-[200px]">
                    {resultImage ? (
                      <img
                        src={resultImage || "/placeholder.svg"}
                        alt="Result"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-center text-muted-foreground">
                        <p>Processed image will appear here</p>
                      </div>
                    )}
                  </div>

                  <Button
                    onClick={downloadImage}
                    disabled={!resultImage}
                    className="w-full bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white border-none"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download Image
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Hidden canvas for image processing */}
            <canvas ref={canvasRef} className="hidden"></canvas>

            {/* Footer */}
            <div className="mt-12 text-center text-teal-500 text-lg">
              Developed by <span className="font-bold">MANEN.tech</span> | © 2025
            </div>
          </TabsContent>

          <TabsContent value="code" className="mt-0">
            <Card className="bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border-teal-500/20 shadow-lg shadow-teal-500/5">
              <CardHeader>
                <CardTitle className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                  Implementation Code
                </CardTitle>
                <CardDescription>The core functionality of the color replacement tool</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-black/90 text-white p-4 rounded-lg overflow-auto max-h-[600px]">
                  <pre className="text-sm">
                    <code>{`// Python OpenCV Implementation (Original)
import cv2 
import numpy as np  
import streamlit as st 
from PIL import Image

def replace_color(image, target_color, replacement_color, tolerance=30):
    # Convert image to HSV
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)

    # Convert target color to HSV
    target_color = np.uint8([[target_color]])
    hsv_target = cv2.cvtColor(target_color, cv2.COLOR_BGR2HSV)[0][0]

    # Define color range
    lower_bound = np.array([max(0, hsv_target[0] - tolerance), 50, 50])
    upper_bound = np.array([min(179, hsv_target[0] + tolerance), 255, 255])

    # Create mask and apply replacement
    mask = cv2.inRange(hsv, lower_bound, upper_bound)
    image[mask > 0] = replacement_color

    return image

# JavaScript Implementation (Current)
// Convert RGB to HSV
const rgbToHsv = (r, g, b) => {
  r /= 255
  g /= 255
  b /= 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const v = max

  const d = max - min
  s = max === 0 ? 0 : d / max

  if (max === min) {
    h = 0 // achromatic
  } else {
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      case b:
        h = (r - g) / d + 4
        break
    }
    h /= 6
  }

  return { h: h * 180, s: s * 255, v: v * 255 }
}

// Process the image to replace colors using HSV color space
const processImage = () => {
  if (!sourceImage) return
  
  setIsProcessing(true)
  
  const img = new Image()
  img.crossOrigin = "anonymous"
  img.onload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // Set canvas dimensions to match image
    canvas.width = img.width
    canvas.height = img.height
    
    // Draw the original image
    ctx.drawImage(img, 0, 0)
    
    // Get image data
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imageData.data
    
    // Convert hex colors to RGB
    const targetRGB = hexToRgb(targetColor)
    const replacementRGB = hexToRgb(replacementColor)
    
    if (!targetRGB || !replacementRGB) return
    
    // Convert target RGB to HSV
    const targetHSV = rgbToHsv(targetRGB.r, targetRGB.g, targetRGB.b)

    // Define lower and upper bounds for the HSV color range
    const lowerH = Math.max(0, targetHSV.h - tolerance[0])
    const upperH = Math.min(180, targetHSV.h + tolerance[0])
    
    // Replace colors
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      
      // Convert pixel RGB to HSV
      const pixelHSV = rgbToHsv(r, g, b)
      
      // Check if pixel is within the target color range
      let inRange = false
      if (lowerH <= upperH) {
        inRange = pixelHSV.h >= lowerH && pixelHSV.h <= upperH
      } else {
        inRange = pixelHSV.h >= lowerH || pixelHSV.h <= upperH
      }
      
      // Additional check for saturation and value
      inRange = inRange && pixelHSV.s > 50 && pixelHSV.v > 50
      
      // Replace color if in range
      if (inRange) {
        data[i] = replacementRGB.r
        data[i + 1] = replacementRGB.g
        data[i + 2] = replacementRGB.b
      }
    }
    
    // Put the modified image data back
    ctx.putImageData(imageData, 0, 0)
    
    // Convert canvas to data URL
    setResultImage(canvas.toDataURL('image/png'))
    setIsProcessing(false)
  }
  
  img.src = sourceImage
}`}</code>
                  </pre>
                </div>
              </CardContent>
            </Card>

            {/* PyDeck Configuration */}
            <Card className="mt-8 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border-teal-500/20 shadow-lg shadow-teal-500/5">
              <CardHeader>
                <CardTitle className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                  PyDeck Configuration
                </CardTitle>
                <CardDescription>Configuration for PyDeck extension (for geospatial visualizations)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-black/90 text-white p-4 rounded-lg overflow-auto">
                  <pre className="text-sm">
                    <code>{`{
  "load_extensions": {
    "pydeck/extension": true
  }
}`}</code>
                  </pre>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  This configuration can be used to enable PyDeck extensions for advanced geospatial visualizations,
                  which could be integrated with the color replacement tool for specialized applications like satellite
                  imagery analysis.
                </p>
              </CardContent>
            </Card>

            {/* Footer */}
            <div className="mt-12 text-center text-teal-500 text-lg">
              Developed by <span className="font-bold">MANEN.tech</span> | © 2025
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
