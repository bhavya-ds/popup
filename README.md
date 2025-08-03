# Shopify AI Popup Generator

A minimalist web app that allows Shopify merchants to generate beautiful popup images using AI. Upload product images, describe your desired style, and get AI-generated popup visuals in different aspect ratios.

## Features

- 🖼️ **Image Upload**: Drag & drop or click to upload up to 5 product images
- ✍️ **Style Description**: Text prompt to describe the desired popup style and emotion
- 📐 **Aspect Ratios**: Choose from 1:1 (Square), 9:16 (Portrait), 16:9 (Landscape), 4:5 (Instagram)
- 🤖 **AI Generation**: Mock AI endpoint that simulates popup generation
- 💾 **Download & Embed**: Download generated images and copy embed code for Shopify
- 🎨 **Modern UI**: Black/green theme with smooth animations and microinteractions

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Development**: ESLint + Prettier

## Getting Started

### Prerequisites

- Node.js 16+ 
- Yarn or npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd shopify-ai-popup-generator
```

2. Install dependencies:
```bash
yarn install
```

3. Start the development server:
```bash
yarn dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

1. **Upload Images**: Drag and drop or click to upload up to 5 product images
2. **Describe Style**: Enter a text prompt describing the desired popup style (e.g., "minimal, luxury, Dior-like")
3. **Select Aspect Ratio**: Choose from Square, Portrait, Landscape, or Instagram formats
4. **Generate**: Click the "Generate Popup" button to create AI-generated popups
5. **Download & Embed**: Download the generated images or copy the embed code for your Shopify store

## Project Structure

```
src/
├── components/          # React components
│   ├── ImageUpload.tsx
│   ├── PromptInput.tsx
│   ├── AspectRatioSelector.tsx
│   ├── GenerateButton.tsx
│   └── ResultViewer.tsx
├── api/                 # API modules
│   └── generate.ts      # Mock AI generation endpoint
├── App.tsx             # Main application component
├── main.tsx            # React entry point
└── index.css           # Global styles
```

## API Integration

The app currently uses a mock API endpoint that simulates AI generation. To integrate with a real AI service:

1. Replace the mock implementation in `src/api/generate.ts`
2. Update the `generatePopup` function to call your AI service
3. Ensure the response format matches the `GeneratedResult` interface

Example real API integration:
```typescript
export const generatePopup = async (request: GenerateRequest): Promise<GeneratedResult[]> => {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  
  if (!response.ok) {
    throw new Error('Failed to generate popup')
  }
  
  return response.json()
}
```

## Customization

### Colors & Theme
The app uses a black/green theme defined in `tailwind.config.js`. You can customize:
- Primary colors in the `colors` section
- Animations in the `keyframes` section
- Font families in the `fontFamily` section

### Styling
Global styles are in `src/index.css` with Tailwind utilities and custom CSS classes.

## Future Enhancements

- [ ] Shopify App Bridge integration
- [ ] User authentication and history
- [ ] Stripe payment integration
- [ ] Real AI service integration
- [ ] Advanced customization options
- [ ] Bulk generation capabilities

## Development

### Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn lint` - Run ESLint

### Code Style

The project uses ESLint with React and TypeScript rules. Run `yarn lint` to check for issues.

## License

MIT License - see LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

Built with ❤️ for Shopify merchants 