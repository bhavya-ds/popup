import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Loader2 } from 'lucide-react'

interface GenerateButtonProps {
  isGenerating: boolean
  onGenerate: () => void
  disabled: boolean
}

const GenerateButton: React.FC<GenerateButtonProps> = ({ isGenerating, onGenerate, disabled }) => {
  const loadingTexts = [
    "Analyzing images...",
    "Processing style...",
    "Generating popup...",
    "Finalizing design..."
  ]

  return (
    <motion.button
      onClick={onGenerate}
      disabled={disabled || isGenerating}
      className={`relative px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
        disabled || isGenerating
          ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
          : 'bg-neon-green text-black hover:bg-dark-green hover:scale-105 active:scale-95 glow-border'
      }`}
      whileHover={!disabled && !isGenerating ? { scale: 1.05 } : {}}
      whileTap={!disabled && !isGenerating ? { scale: 0.95 } : {}}
    >
      <div className="flex items-center justify-center space-x-3">
        {isGenerating ? (
          <>
            <Loader2 className="animate-spin" size={24} />
            <div className="relative">
              <span className="opacity-0">Generate Popup</span>
              <motion.span
                className="absolute inset-0"
                animate={{
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {loadingTexts[Math.floor((Date.now() / 1000) % loadingTexts.length)]}
              </motion.span>
            </div>
          </>
        ) : (
          <>
            <Sparkles size={24} />
            <span>Generate Popup</span>
          </>
        )}
      </div>
      
      {/* Glow effect */}
      {!disabled && !isGenerating && (
        <motion.div
          className="absolute inset-0 rounded-lg bg-neon-green/20 blur-xl -z-10"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
    </motion.button>
  )
}

export default GenerateButton 