import React from 'react'
import { motion } from 'framer-motion'

interface AspectRatioSelectorProps {
  selectedRatio: string
  setSelectedRatio: (ratio: string) => void
}

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selectedRatio, setSelectedRatio }) => {
  const ratios = [
    { value: '1:1', label: 'Square', description: '1:1' },
    { value: '9:16', label: 'Portrait', description: '9:16' },
    { value: '16:9', label: 'Landscape', description: '16:9' },
    { value: '4:5', label: 'Instagram', description: '4:5' }
  ]

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold glow-text">Aspect Ratio</h2>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        {ratios.map((ratio) => (
          <motion.button
            key={ratio.value}
            onClick={() => setSelectedRatio(ratio.value)}
            className={`relative p-4 rounded-lg border transition-all duration-300 ${
              selectedRatio === ratio.value
                ? 'border-neon-green bg-neon-green/10 glow-border'
                : 'border-gray-600 bg-dark-gray hover:border-neon-green hover:bg-gray-800'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-center space-y-2">
              <div className={`mx-auto w-12 h-12 border-2 rounded ${
                selectedRatio === ratio.value ? 'border-neon-green' : 'border-gray-500'
              }`} style={{
                aspectRatio: ratio.value.replace(':', '/')
              }} />
              <div>
                <p className="font-medium text-sm">{ratio.label}</p>
                <p className="text-xs text-gray-400">{ratio.description}</p>
              </div>
            </div>
            
            {selectedRatio === ratio.value && (
              <motion.div
                layoutId="selectedRatio"
                className="absolute -top-1 -right-1 w-4 h-4 bg-neon-green rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>
      
      <p className="text-sm text-gray-400 text-center">
        Choose the best format for your popup display
      </p>
    </div>
  )
}

export default AspectRatioSelector 