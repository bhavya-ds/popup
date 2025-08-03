import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Code, Copy, Check, ExternalLink } from 'lucide-react'
import { GeneratedResult } from '../App'

interface ResultViewerProps {
  results: GeneratedResult[]
}

const ResultViewer: React.FC<ResultViewerProps> = ({ results }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleDownload = (imageUrl: string, aspectRatio: string) => {
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = `popup-${aspectRatio}-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleCopyEmbed = async (imageUrl: string, aspectRatio: string) => {
    const embedCode = `<div class="shopify-popup" style="max-width: 100%; aspect-ratio: ${aspectRatio.replace(':', '/')};">
  <img src="${imageUrl}" alt="Shopify Popup" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;" />
</div>`
    
    try {
      await navigator.clipboard.writeText(embedCode)
      setCopiedId(`${imageUrl}-${aspectRatio}`)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const getAspectRatioClass = (ratio: string) => {
    switch (ratio) {
      case '1:1': return 'aspect-square'
      case '9:16': return 'aspect-[9/16]'
      case '16:9': return 'aspect-video'
      case '4:5': return 'aspect-[4/5]'
      default: return 'aspect-square'
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold glow-text mb-2">Generated Popups</h2>
        <p className="text-gray-300">Your AI-generated popup images are ready!</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {results.map((result, index) => (
          <motion.div
            key={result.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-effect rounded-lg p-6 space-y-4"
          >
            {/* Image Preview */}
            <div className="relative group">
              <div className={`${getAspectRatioClass(result.aspectRatio)} rounded-lg overflow-hidden border border-gray-600`}>
                <img
                  src={result.imageUrl}
                  alt={`Generated popup ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Overlay with actions */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                <motion.button
                  onClick={() => handleDownload(result.imageUrl, result.aspectRatio)}
                  className="p-3 bg-neon-green/20 backdrop-blur-sm rounded-full hover:bg-neon-green/30 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Download size={20} className="text-neon-green" />
                </motion.button>
                
                <motion.button
                  onClick={() => handleCopyEmbed(result.imageUrl, result.aspectRatio)}
                  className="p-3 bg-neon-green/20 backdrop-blur-sm rounded-full hover:bg-neon-green/30 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {copiedId === `${result.imageUrl}-${result.aspectRatio}` ? (
                    <Check size={20} className="text-green-400" />
                  ) : (
                    <Code size={20} className="text-neon-green" />
                  )}
                </motion.button>
              </div>
            </div>

            {/* Info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Aspect Ratio:</span>
                <span className="text-neon-green font-mono">{result.aspectRatio}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Format:</span>
                <span className="text-gray-300">PNG</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <motion.button
                onClick={() => handleDownload(result.imageUrl, result.aspectRatio)}
                className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 bg-neon-green/10 border border-neon-green rounded-lg hover:bg-neon-green/20 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download size={16} />
                <span className="text-sm">Download</span>
              </motion.button>
              
              <motion.button
                onClick={() => handleCopyEmbed(result.imageUrl, result.aspectRatio)}
                className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 bg-neon-green/10 border border-neon-green rounded-lg hover:bg-neon-green/20 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {copiedId === `${result.imageUrl}-${result.aspectRatio}` ? (
                  <>
                    <Check size={16} />
                    <span className="text-sm">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    <span className="text-sm">Copy Embed</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Embed Instructions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-effect rounded-lg p-6"
      >
        <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <Code className="text-neon-green" />
          <span>How to Use</span>
        </h3>
        
        <div className="space-y-4 text-sm">
          <p className="text-gray-300">
            Copy the embed code and paste it into your Shopify theme or popup builder. 
            The code includes responsive styling and will adapt to your site's design.
          </p>
          
          <div className="bg-dark-gray p-4 rounded-lg border border-gray-600">
            <code className="text-neon-green font-mono text-xs">
              {`<!-- Example embed code -->
<div class="shopify-popup" style="max-width: 100%; aspect-ratio: 1/1;">
  <img src="your-popup-url.png" alt="Shopify Popup" 
       style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;" />
</div>`}
            </code>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ResultViewer 