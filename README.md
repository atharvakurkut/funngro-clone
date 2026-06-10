# Funngro Clone

A modern, responsive website clone of Funngro - India's premier platform for young Indians to earn from real brands.

## Project Overview

This project recreates the Funngro website with modern web technologies, featuring:
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **SEO-Friendly**: Semantic HTML structure with meta tags
- **Modern Stack**: React 18 + Vite for fast development and builds
- **Component-Based**: Modular, reusable components for easy maintenance

## Features

- **Hero Section**: Eye-catching landing with key metrics
- **Brand Wall**: Display of 5,000+ partner brands
- **How It Works**: Simple 3-step process explanation
- **Income Ladder**: Progressive earning stages (Start → Grow → Build)
- **Testimonials**: Real user success stories
- **Feature Showcase**: Interactive app screen display
- **Call-to-Action**: Download links and engagement buttons
- **Navigation**: Sticky header with smooth scrolling
- **Footer**: Comprehensive navigation and links

## Tech Stack

- **Frontend**: React 18.2.0
- **Build Tool**: Vite 4.3.9
- **Styling**: CSS3 with responsive design
- **Language**: JavaScript (JSX)

## Project Structure

```
funngro-clone/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── BrandWall.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── IncomeLadder.jsx
│   │   ├── Testimonials.jsx
│   │   ├── FeatureShowcase.jsx
│   │   └── CTA.jsx
│   ├── pages/
│   │   └── Home.jsx
│   ├── styles/
│   │   ├── index.css
│   │   ├── Header.css
│   │   ├── Footer.css
│   │   ├── App.css
│   │   ├── Hero.css
│   │   ├── BrandWall.css
│   │   ├── HowItWorks.css
│   │   ├── IncomeLadder.css
│   │   ├── Testimonials.css
│   │   ├── FeatureShowcase.css
│   │   └── CTA.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. Navigate to the project directory:
   ```bash
   cd funngro-clone
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start the development server:

```bash
npm run dev
```

The application will automatically open at `http://localhost:3000` with hot module replacement enabled.

## Build

Create a production build:

```bash
npm run build
```

## Preview

Preview the production build locally:

```bash
npm run preview
```

## Styling

The project uses vanilla CSS with:
- **Mobile-First Design**: All designs start mobile and scale up
- **Responsive Breakpoints**: 480px, 768px, 1024px, 1200px
- **Color Scheme**:
  - Primary Teal: `#00d4aa`
  - Dark: `#1a1a1a`, `#333`
  - Light: `#f5f5f5`, `#f9f9f9`
- **Grid Layouts**: CSS Grid for complex layouts
- **Flexbox**: For alignment and distribution

## SEO Optimization

- Semantic HTML structure
- Meta descriptions in head
- Proper heading hierarchy (h1, h2, h3)
- Image alt attributes
- Responsive design for mobile SEO
- Fast load times with Vite

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Future Enhancements

- [ ] Company page
- [ ] Teen/User page
- [ ] Blog section
- [ ] Contact form
- [ ] Backend integration
- [ ] Authentication
- [ ] Database

## Contributing

Contributions are welcome! Please feel free to submit a pull request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contact

For more information, visit [www.funngro.com](https://www.funngro.com)
