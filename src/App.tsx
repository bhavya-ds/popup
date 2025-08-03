import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Download, Code, Sparkles, X } from 'lucide-react'
import ImageUpload from './components/ImageUpload'
import PromptInput from './components/PromptInput'
import AspectRatioSelector from './components/AspectRatioSelector'
import GenerateButton from './components/GenerateButton'
import ResultViewer from './components/ResultViewer'
import { generatePopup } from './api/generate'

export interface UploadedImage {
  id: string
  file: File
  preview: string
}

export interface GeneratedResult {
  id: string
  imageUrl: string
  aspectRatio: string
}

function App() {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([])
  const [prompt, setPrompt] = useState('')
  const [selectedRatio, setSelectedRatio] = useState('1:1')
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<GeneratedResult[]>([])
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (uploadedImages.length === 0) {
      setError('Please upload at least one product image')
      return
    }
    
    if (!prompt.trim()) {
      setError('Please enter a description for your popup')
      return
    }

    setIsGenerating(true)
    setError('')

    try {
      const generatedResults = await generatePopup({
        images: uploadedImages,
        prompt: prompt.trim(),
        ratio: selectedRatio
      })
      
      setResults(generatedResults)
    } catch (err) {
      setError('Failed to generate popup. Please try again.')
      console.error('Generation error:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  const clearError = () => setError('')

  return (
    <div className="min-h-screen bg-black gradient-bg">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold glow-text mb-4">
            AI Popup Generator
          </h1>
          <p className="text-xl text-gray-300 font-light">
            for Shopify Merchants
          </p>
        </motion.div>

        <div className="space-y-8">
          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-effect rounded-lg p-4 flex items-center justify-between"
              >
                <span className="text-red-400">{error}</span>
                <button
                  onClick={clearError}
                  className="text-gray-400 hover:text-neon-green transition-colors"
                >
                  <X size={20} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Image Upload Block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <ImageUpload
              uploadedImages={uploadedImages}
              setUploadedImages={setUploadedImages}
            />
          </motion.div>

          {/* Prompt Input Block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <PromptInput
              prompt={prompt}
              setPrompt={setPrompt}
            />
          </motion.div>

          {/* Aspect Ratio Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <AspectRatioSelector
              selectedRatio={selectedRatio}
              setSelectedRatio={setSelectedRatio}
            />
          </motion.div>

          {/* Generate Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center"
          >
            <GenerateButton
              isGenerating={isGenerating}
              onGenerate={handleGenerate}
              disabled={uploadedImages.length === 0 || !prompt.trim()}
            />
          </motion.div>

          {/* Results */}
          <AnimatePresence>
            {results.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.6 }}
              >
                <ResultViewer results={results} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default App 