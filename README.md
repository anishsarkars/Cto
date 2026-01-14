# QuickDrop - 10-Minute Delivery

A minimal, modern landing page for a Y Combinator-style 10-minute delivery startup.

## Features

- Clean, minimal design inspired by successful YC startups
- Fully responsive layout
- Smooth scroll animations
- Interactive availability checker
- Modern CSS with custom properties
- Lightweight vanilla JavaScript

## Structure

```
.
├── index.html       # Main HTML file
├── styles.css       # Styles and responsive design
├── script.js        # Interactive functionality
└── README.md        # This file
```

## Getting Started

Simply open `index.html` in a web browser. No build process or dependencies required.

For local development with live reload:

```bash
# Using Python 3
python3 -m http.server 8000

# Or using Python 2
python -m SimpleHTTPServer 8000

# Or using Node.js (if you have npx)
npx serve
```

Then open http://localhost:8000 in your browser.

## Design Philosophy

This landing page follows YC startup best practices:

- **Clear value proposition**: Immediately communicates the core benefit (10-minute delivery)
- **Minimal friction**: Simple address checker to engage users
- **Social proof**: Stats section showing key metrics
- **How it works**: Clear 3-step process
- **Strong CTAs**: Multiple conversion points throughout the page
- **Mobile-first**: Fully responsive design that works on all devices

## Customization

- **Colors**: Edit CSS variables in `styles.css` under `:root`
- **Content**: Update text directly in `index.html`
- **Cities**: Modify the `cities` array in `script.js` to add/remove available cities

## Browser Support

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

## License

Free to use and modify.
