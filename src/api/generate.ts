import { UploadedImage, GeneratedResult } from '../App'

interface GenerateRequest {
  images: UploadedImage[]
  prompt: string
  ratio: string
}

// Mock delay to simulate AI processing
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Generate mock image URLs based on the prompt and ratio
const generateMockImageUrl = (prompt: string, ratio: string, index: number): string => {
  const baseUrl = 'https://picsum.photos'
  const [width, height] = ratio.split(':').map(Number)
  
  // Use different seed based on prompt and ratio for consistent "generated" images
  const seed = Math.abs(prompt.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) + index
  
  return `${baseUrl}/${width * 100}/${height * 100}?random=${seed}`
}

export const generatePopup = async (request: GenerateRequest): Promise<GeneratedResult[]> => {
  // Simulate API processing time
  await delay(3000 + Math.random() * 2000)
  
  const { images, prompt, ratio } = request
  
  // Generate 2-3 variations of the popup
  const numVariations = Math.floor(Math.random() * 2) + 2 // 2-3 variations
  
  const results: GeneratedResult[] = []
  
  for (let i = 0; i < numVariations; i++) {
    results.push({
      id: `popup-${Date.now()}-${i}`,
      imageUrl: generateMockImageUrl(prompt, ratio, i),
      aspectRatio: ratio
    })
  }
  
  return results
}

// Alternative: If you want to use a real AI service, you can replace the above with:
/*
export const generatePopup = async (request: GenerateRequest): Promise<GeneratedResult[]> => {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })
  
  if (!response.ok) {
    throw new Error('Failed to generate popup')
  }
  
  return response.json()
}
*/ 