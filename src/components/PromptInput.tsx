import React from 'react'
import { motion } from 'framer-motion'
import { MessageSquare } from 'lucide-react'

interface PromptInputProps {
  prompt: string
  setPrompt: (prompt: string) => void
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold glow-text">Popup Style</h2>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-3"
      >
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the style and emotion you want for your popup... (e.g., 'minimal, luxury, Dior-like aesthetic with soft lighting')"
            className="w-full h-32 px-4 py-3 bg-dark-gray border border-gray-600 rounded-lg text-neon-green placeholder-gray-500 focus:border-neon-green focus:outline-none focus:ring-2 focus:ring-neon-green/20 transition-all resize-none font-mono"
            maxLength={500}
          />
          <div className="absolute top-3 right-3 text-gray-500">
            <MessageSquare size={20} />
          </div>
        </div>
        
        <div className="flex justify-between items-center text-sm">
          <p className="text-gray-400">
            Be specific about colors, mood, and style preferences
          </p>
          <span className={`${prompt.length > 450 ? 'text-red-400' : 'text-gray-500'}`}>
            {prompt.length}/500
          </span>
        </div>
        
        {/* Example Prompts */}
        <div className="space-y-2">
          <p className="text-sm text-gray-400">Example prompts:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "Minimal luxury with gold accents",
              "Bold, modern with neon highlights",
              "Soft, romantic with pastel tones",
              "Professional, clean with blue theme"
            ].map((example, index) => (
              <motion.button
                key={index}
                onClick={() => setPrompt(example)}
                className="text-left p-2 text-xs bg-gray-800/50 border border-gray-700 rounded hover:border-neon-green hover:bg-gray-800 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {example}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default PromptInput 