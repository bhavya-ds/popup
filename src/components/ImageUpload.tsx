import React, { useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { UploadedImage } from '../App'

interface ImageUploadProps {
  uploadedImages: UploadedImage[]
  setUploadedImages: React.Dispatch<React.SetStateAction<UploadedImage[]>>
}

const ImageUpload: React.FC<ImageUploadProps> = ({ uploadedImages, setUploadedImages }) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragOver, setIsDragOver] = React.useState(false)

  const handleFileSelect = useCallback((files: FileList | null) => {
    if (!files) return

    const newImages: UploadedImage[] = []
    const maxImages = 5

    Array.from(files).forEach((file) => {
      if (newImages.length >= maxImages) return
      
      if (file.type.startsWith('image/')) {
        const id = Math.random().toString(36).substr(2, 9)
        const preview = URL.createObjectURL(file)
        
        newImages.push({
          id,
          file,
          preview
        })
      }
    })

    setUploadedImages(prev => {
      const combined = [...prev, ...newImages]
      return combined.slice(0, maxImages)
    })
  }, [setUploadedImages])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    handleFileSelect(e.dataTransfer.files)
  }, [handleFileSelect])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const removeImage = (id: string) => {
    setUploadedImages(prev => {
      const imageToRemove = prev.find(img => img.id === id)
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.preview)
      }
      return prev.filter(img => img.id !== id)
    })
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold glow-text">Product Images</h2>
      
      {/* Upload Area */}
      <motion.div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
          isDragOver 
            ? 'border-neon-green bg-neon-green/10 glow-border' 
            : 'border-gray-600 hover:border-neon-green hover:bg-gray-900/50'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => handleFileSelect(e.target.files)}
          className="hidden"
        />
        
        <div className="space-y-4">
          <Upload className="mx-auto h-12 w-12 text-neon-green" />
          <div>
            <p className="text-lg font-medium">
              {uploadedImages.length === 0 ? 'Upload Product Images' : 'Add More Images'}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Drag & drop or click to upload (max 5 images)
            </p>
          </div>
          <button
            onClick={openFileDialog}
            className="px-6 py-2 bg-neon-green/10 border border-neon-green rounded-lg hover:bg-neon-green/20 transition-colors"
          >
            Choose Files
          </button>
        </div>
      </motion.div>

      {/* Image Thumbnails */}
      <AnimatePresence>
        {uploadedImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {uploadedImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="aspect-square rounded-lg overflow-hidden border border-gray-600 hover:border-neon-green transition-colors">
                  <img
                    src={image.preview}
                    alt={`Product ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => removeImage(image.id)}
                      className="p-2 bg-red-500/80 rounded-full hover:bg-red-500 transition-colors"
                    >
                      <X size={16} className="text-white" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-1 text-center">
                  Image {index + 1}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Count */}
      {uploadedImages.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-gray-400 text-center"
        >
          {uploadedImages.length} of 5 images uploaded
        </motion.p>
      )}
    </div>
  )
}

export default ImageUpload 