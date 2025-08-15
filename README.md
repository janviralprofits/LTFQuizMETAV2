# YouTube Quiz Application

An interactive React-based quiz application designed for YouTube monetization lead generation. Features a modern UI with smooth animations, iframe embedding support, and complete URL parameter preservation for advertising attribution.

## 🚀 Live Demo

The quiz presents 6 engaging questions about YouTube monetization and redirects users to a landing page while preserving all tracking parameters from advertising sources.

## ✨ Features

- **Interactive Quiz Interface**: 6 multiple-choice questions with smooth animations
- **Progress Tracking**: Visual progress bar showing completion status
- **Iframe-Ready**: Designed for embedding in Go High Level (GHL) funnels
- **Parameter Preservation**: Maintains UTM parameters and tracking data from ads
- **Cross-Platform Ads**: Supports YouTube, Google, Facebook, and other ad platforms
- **Mobile Responsive**: Optimized for all screen sizes
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **Framer Motion** for animations
- **Wouter** for routing
- **TanStack Query** for state management

### Backend
- **Node.js** with Express.js
- **TypeScript** with ES modules
- **Drizzle ORM** for database operations
- **PostgreSQL** database support

### Development Tools
- **Vite** for fast development and builds
- **tsx** for TypeScript execution
- **Hot Module Replacement** for rapid development

## 🏗 Architecture

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components (quiz, 404)
│   │   ├── lib/           # Utilities and configuration
│   │   └── hooks/         # Custom React hooks
├── server/                # Backend Express server
│   ├── index.ts          # Main server entry point
│   ├── routes.ts         # API route definitions
│   └── storage.ts        # Database abstraction layer
├── shared/               # Shared types and schemas
└── wordpress-*.php       # WordPress integration templates
```

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/youtube-quiz-app.git
   cd youtube-quiz-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy and configure environment variables
   cp .env.example .env
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5000`

## 🌐 Deployment

### Replit Deployment
This project is optimized for Replit deployment:
1. Import the repository into Replit
2. The app will automatically install dependencies and start
3. Use the provided deployment URL for iframe embedding

### Manual Deployment
```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📱 WordPress Integration

Three WordPress templates are provided for different integration approaches:

### 1. Clean Iframe Embed (`wordpress-quiz-clean.php`)
- Removes WordPress conflicts and tracking scripts
- Best for iframe embedding without interference
- Includes loading states and error handling

### 2. Direct Redirect (`wordpress-quiz-redirect.php`)
- Immediately redirects users to the quiz
- Adds WordPress tracking parameters
- Always works without iframe issues

### 3. Standard Template (`wordpress-quiz-template.php`)
- Basic iframe implementation
- For sites without script conflicts

## 🔗 URL Parameter Preservation

The quiz automatically preserves tracking parameters from:
- **Google Ads**: `gclid`, `utm_*` parameters
- **YouTube Ads**: `utm_source=youtube`, campaign data
- **Facebook Ads**: `fbclid`, `utm_*` parameters
- **Custom Tracking**: Any additional UTM parameters

### Parameter Flow
```
Ad Click → GHL Funnel Page → Quiz (iframe) → Landing Page
```
All parameters are maintained throughout the entire funnel.

## 🎯 Quiz Questions

1. Current experience with YouTube monetization
2. Available time commitment for content creation
3. Goals for YouTube income
4. Biggest challenges with faceless channels
5. Most helpful resource needs
6. Preferred next steps

## 🔄 Redirect Configuration

After quiz completion, users are redirected to:
```
https://viralprofits.co/get-access
```

With all original tracking parameters preserved.

## 🛡 Iframe Security

The application includes proper headers for iframe embedding:
- `X-Frame-Options: ALLOWALL`
- `Content-Security-Policy: frame-ancestors *`
- Cross-origin communication support

## 📊 Analytics Support

- Preserves all UTM parameters for attribution
- Supports Google Analytics tracking
- Facebook Pixel compatible
- Custom event tracking ready

## 🚀 Performance

- Fast loading with Vite bundling
- Smooth 400ms transitions between questions
- Optimized for mobile devices
- Minimal bundle size with tree shaking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in this repository
- Check the documentation in `replit.md`
- Review the WordPress integration templates

## 🔮 Roadmap

- [ ] Advanced analytics dashboard
- [ ] A/B testing for questions
- [ ] Multi-language support
- [ ] Advanced customization options
- [ ] Integration with more funnel platforms

---

Built with ❤️ for effective lead generation and conversion optimization.