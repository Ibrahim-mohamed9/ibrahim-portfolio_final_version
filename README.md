# Ibrahim Elrobaa — Portfolio Website

A premium, futuristic portfolio website built with Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion, and Three.js.

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework, SSR, SEO |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Three.js | 3D particle hero canvas |
| React Icons | Icon library |
| Claude API (claude-sonnet-4-6) | AI portfolio assistant |

## 📁 Project Structure

```
ibrahim-portfolio/
├── app/
│   ├── globals.css          # Design tokens, utility classes
│   ├── layout.tsx           # Root layout with SEO metadata
│   ├── page.tsx             # Main page — all sections composed here
│   ├── sitemap.ts           # Auto-generated sitemap
│   └── robots.ts            # Search engine directives
├── components/
│   ├── Navbar.tsx           # Sticky nav with mobile drawer
│   ├── Hero.tsx             # Hero with typewriter + Three.js canvas
│   ├── HeroCanvas.tsx       # Three.js particle constellation
│   ├── About.tsx            # About me with facts & values
│   ├── Skills.tsx           # Animated skill bars (4 categories)
│   ├── Projects.tsx         # E-Sport System + NTI Clinic cards
│   ├── Journey.tsx          # Learning timeline + practice areas
│   ├── Experience.tsx       # NTI program + team projects
│   ├── GitHubDashboard.tsx  # Live GitHub API integration
│   ├── Blog.tsx             # Blog structure (ready for posts)
│   ├── Contact.tsx          # Form + contact links + CV download
│   ├── Footer.tsx           # Simple footer
│   ├── AIAssistant.tsx      # Claude-powered chat widget (FAB)
│   └── StructuredData.tsx   # JSON-LD schema for SEO
└── public/
    └── Ibrahim-Mohamed-CV.pdf  ← Place your CV PDF here!
```

## ⚙️ Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## 📌 Important: Add Your CV

Place your CV PDF at:
```
public/Ibrahim-Mohamed-CV.pdf
```

This enables the "Download CV" button in the Contact section.

## 🎨 Design System

Colors are defined as CSS variables in `globals.css`:

```css
--bg-primary: #050B18        /* Page background */
--bg-secondary: #0A1628      /* Elevated surfaces */
--bg-card: #0F2040           /* Cards */
--accent-blue: #3B82F6       /* Primary accent */
--accent-cyan: #06B6D4       /* Secondary accent */
```

Fonts loaded via `next/font/google`:
- **Space Grotesk** — headings (futuristic, geometric)
- **Inter** — body text (clean, readable)
- **JetBrains Mono** — code labels

## 🤖 AI Assistant

The floating chat widget uses the Claude API (`claude-sonnet-4-6`). It's pre-loaded with a detailed system prompt about Ibrahim's background, projects, and skills. It only answers questions it has data for — no hallucinations about fake experience.

The API key is handled by the deployment environment (Anthropic's proxy in this setup). For self-hosted deployment, add your own API key:

```bash
# .env.local
ANTHROPIC_API_KEY=your_key_here
```

Then update `AIAssistant.tsx` to use a server-side API route instead of direct fetch.

## 📊 GitHub Dashboard

`GitHubDashboard.tsx` fetches live data from:
- `https://api.github.com/users/Ibrahim-mohamed9`
- `https://api.github.com/users/Ibrahim-mohamed9/repos`

Falls back to static data if the API is rate-limited.

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the .next folder
```

## 📈 SEO Features

- ✅ Complete Open Graph tags
- ✅ Twitter Card meta
- ✅ JSON-LD structured data (Person schema)
- ✅ Auto-generated sitemap.xml
- ✅ robots.txt
- ✅ Semantic HTML throughout
- ✅ Next.js font optimization
- ✅ Image optimization via next/image

## 🔧 Customization Checklist

- [ ] Add `public/Ibrahim-Mohamed-CV.pdf`
- [ ] Replace `https://ibrahim-elrobaa.dev` with your actual domain
- [ ] Add Google Search Console verification code in `layout.tsx`
- [ ] Update `public/og-image.png` (1200×630px) for social sharing
- [ ] Write first blog posts and add them to `Blog.tsx`
- [ ] Add Google Analytics or Vercel Analytics

## 📞 Contact

Ibrahim Mohamed Elrobaa  
ibrahimmohamedelrobaa@gmail.com  
github.com/Ibrahim-mohamed9
