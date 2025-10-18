# 🎬 ANIMPLEX - Quick Start Guide

## 🚀 Your Development Server is Running!

**Open your browser and go to:** `http://localhost:5173`

---

## 📱 Features to Explore

### 1. **Home Page** (`/`)
- Beautiful hero banner with auto-rotating featured anime
- Scroll through multiple carousels: Top Rated, Trending Now, Action & Adventure
- Click any anime card to view details
- Hover over cards to see quick info and add to watchlist

### 2. **Search Page** (`/search`)
- Use the search bar in the navbar or visit `/search` directly
- Search for any anime by title
- See results in a beautiful grid layout

### 3. **Anime Details Page** (`/anime/:id`)
- Click any anime card to see full details
- View synopsis, rating, episodes, genres, and more
- Watch trailer button (if available)
- Add/remove from watchlist with instant feedback

### 4. **Watchlist Page** (`/watchlist`)
- See all your saved anime in one place
- Persists in localStorage (survives page refreshes!)
- Remove items with the same card interface

---

## 🎨 Design Highlights

### Color Scheme
- **Dark Background**: `#0A0A0F` - Deep, cinematic black
- **Primary Red**: `#E94560` - Bold accent color
- **Secondary Purple**: `#6C63FF` - Vibrant secondary
- **Accent Pink**: `#FF4BCD` - Playful highlights

### Animations
- Page transitions with Framer Motion
- Card hover effects with scale and glow
- Smooth carousel scrolling
- Loading skeletons while fetching data

### Responsive Design
- Works perfectly on mobile, tablet, and desktop
- Hamburger menu on mobile devices
- Adaptive grid layouts

---

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 📂 Important Files

| File | Description |
|------|-------------|
| `src/App.jsx` | Main app with routing setup |
| `src/pages/Home.jsx` | Home page with hero & carousels |
| `src/pages/AnimeDetails.jsx` | Individual anime details |
| `src/pages/Search.jsx` | Search functionality |
| `src/pages/Watchlist.jsx` | User's saved anime |
| `src/components/AnimeCard.jsx` | Reusable anime card |
| `src/components/Navbar.jsx` | Navigation bar |
| `src/services/api.js` | Jikan API integration |
| `tailwind.config.js` | Custom theme colors |

---

## 🌐 API Information

**Jikan API** - Free MyAnimeList API
- Base URL: `https://api.jikan.moe/v4`
- Rate Limit: Automatically handled (1 request/second)
- No authentication required

---

## 💡 Tips

1. **Rate Limiting**: The app automatically handles API rate limits - don't worry if data loads sequentially!

2. **LocalStorage**: Your watchlist is saved in browser storage. Clear browser data to reset.

3. **Toast Notifications**: Look for toast messages in the top-right when adding/removing from watchlist.

4. **Hero Banner**: The home page hero rotates between top 5 anime automatically.

5. **Responsive Testing**: Try resizing your browser or use DevTools mobile view.

---

## 🐛 Known Issues / Notes

- The CSS linter shows warnings for `@tailwind` directives - this is normal and doesn't affect functionality
- Jikan API has rate limits - data loads sequentially with delays
- Some anime may not have trailers available
- Images load from external sources (may vary in quality)

---

## 🎯 Next Steps

### To Customize:
1. **Colors**: Edit `tailwind.config.js` to change the color scheme
2. **Font**: Change Poppins to another Google Font in `src/index.css`
3. **Carousels**: Add more sections in `src/pages/Home.jsx`
4. **API**: Extend `src/services/api.js` with more endpoints

### To Deploy:
1. Run `npm run build`
2. Upload the `dist` folder to:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting service

---

## 🎉 Enjoy Animplex!

You now have a fully functional, beautiful anime streaming UI!

**Key Features:**
✅ Live anime data from Jikan API  
✅ Smooth animations with Framer Motion  
✅ Responsive design for all devices  
✅ Persistent watchlist with localStorage  
✅ Beautiful glassmorphism effects  
✅ Toast notifications  
✅ 404 and empty states  

---

### 💻 Happy Coding!
