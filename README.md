# Cinema Info - Movie Search Database

A modern, SEO-optimized movie search database powered by OMDb API. Discover detailed information about films, ratings, cast, crew, and more.

## 🌟 Features

- **Movie Search**: Search thousands of movies from the OMDb database
- **Detailed Information**: Get comprehensive movie details including:
  - Plot summaries
  - Cast and crew information
  - IMDB ratings and reviews
  - Box office information
  - Awards and nominations
  - Runtime and release year

- **Modern Design**: Clean, elegant UI with dark theme
- **Responsive**: Fully responsive design for desktop, tablet, and mobile
- **PWA Support**: Progressive Web App capabilities for offline support
- **SEO Optimized**: 
  - Structured data (JSON-LD)
  - Open Graph tags for social sharing
  - sitemap.xml and robots.txt
  - Semantic HTML
  - Meta tags for all pages

## 🚀 Quick Start

### Local Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
cinema-info/
├── index.html           # Home page with movie search
├── detail.html          # Movie detail page
├── icon.svg             # Logo and social sharing image
├── manifest.json        # PWA manifest
├── robots.txt           # SEO - search engine crawling
├── sitemap.xml          # SEO - site structure
├── .htaccess            # Apache configuration
├── .well-known/         # Security configuration
├── vercel.json          # Vercel deployment config
├── package.json         # Project dependencies
└── README.md            # This file
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```
VITE_OMDB_API_KEY=your_api_key_here
```

Get your free OMDb API key at: https://www.omdbapi.com/apikey.aspx

## 📱 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Hosting

1. Build the project: `npm run build`
2. Upload files to your hosting provider
3. Configure server to redirect all requests to `index.html`

## 🎨 Design Features

- **Dark Theme**: Eye-friendly dark interface
- **Custom Fonts**: Playfair Display & Inter fonts
- **Smooth Animations**: Hover effects and transitions
- **Accessible**: ARIA labels and semantic HTML
- **Performance**: Optimized for fast loading

## 📊 SEO Features

- ✅ Meta tags (description, keywords, robots)
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card support
- ✅ JSON-LD structured data
- ✅ Sitemap and robots.txt
- ✅ Responsive design (mobile-first)
- ✅ Fast page load times
- ✅ Semantic HTML markup
- ✅ PWA manifest for web app
- ✅ Security headers

## 🔒 Security

The application includes:
- HTTPS enforcement via .htaccess
- Security headers configuration
- Content Security Policy
- XSS protection
- Click-jacking protection
- MIME type sniffing prevention

## 📄 License

MIT License - feel free to use this project for personal or commercial use.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues and submit pull requests.

## 📞 Support

For issues or questions, please open an issue on GitHub or contact us at support@cinemainfo.vercel.app

## 🔗 Links

- **Website**: https://cinemainfo.vercel.app
- **GitHub**: https://github.com/devchauhan/cinemainfo
- **OMDb API**: https://www.omdbapi.com
- **Vercel**: https://vercel.com

---

Made with ❤️ by the Cinema Info Team
