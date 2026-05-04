# Everything Vietnam 🌏

Your AI-powered travel companion for discovering Vietnam. Get personalized itineraries, real-time translation, local insights, and 24/7 AI support.

## ✨ Features

- **🤖 AI-Powered Itineraries** - Get personalized travel plans based on your interests, budget, and time
- **🌐 Real-Time Translation** - Instant Vietnamese-English translation for menus, signs, and conversations
- **🗺️ Local Insights** - Discover authentic experiences and recommendations from the community
- **💬 24/7 AI Co-Pilot** - Ask anything about Vietnam—always available, always helpful
- **📱 Offline Maps & Data** - Download essential info before you go
- **✅ Smart Booking** - Curated hotels, tours, and experiences in one place

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/everythingvietnam.git
cd everythingvietnam

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📁 Project Structure

```
everythingvietnam/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   ├── api/                # API routes
│   │   │   ├── trips/          # Itinerary API
│   │   │   ├── translate/      # Translation API
│   │   │   └── chat/           # AI Chat API
│   │   └── dashboard/          # User dashboard
│   └── components/             # React components
│       ├── Navigation.tsx
│       ├── Hero.tsx
│       ├── Features.tsx
│       ├── HowItWorks.tsx
│       └── Footer.tsx
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── .env.example
```

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite (optional)
- **Styling**: Tailwind CSS
- **Deployment**: Vercel-ready

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 🔧 Configuration

### Environment Variables

Create `.env.local` with:

```
NEXT_PUBLIC_APP_URL=http://localhost:3000
GOOGLE_TRANSLATE_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
DATABASE_URL=sqlite://./data/app.sqlite
JWT_SECRET=your_secret_here
```

See `.env.example` for all available variables.

## 📚 API Endpoints

- `POST /api/trips` - Generate personalized itineraries
- `POST /api/translate` - Translate text
- `POST /api/chat` - Chat with AI co-pilot

## 🎨 Design System

Colors:
- **Primary Red**: #B53427
- **Gold**: #C9861A
- **Green**: #1C3D2F
- **Cream**: #FAF5EE

Typography:
- **Serif**: Cormorant Garamond (headings)
- **Sans**: DM Sans (body)

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t everythingvietnam .
docker run -p 3000:3000 everythingvietnam
```

### Other Platforms
- Netlify
- AWS
- DigitalOcean
- Railway

## 📱 Features in Development

- [ ] User authentication
- [ ] Booking system
- [ ] Payment processing
- [ ] Real-time chat interface
- [ ] Community forum
- [ ] Mobile app (React Native)
- [ ] AR navigation

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💬 Support

- **Email**: support@everythingvietnam.com
- **Discord**: [Join our community](https://discord.gg/everythingvietnam)
- **Twitter**: [@EverythingVN](https://twitter.com/everythingvn)

## 🙏 Acknowledgments

- Design inspired by modern travel platforms
- Built with love for Vietnam travelers
- Thanks to our amazing community

---

**Made with ❤️ for Vietnam travelers around the world**
