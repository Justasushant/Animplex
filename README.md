# 🎬 ANIMPLEX

**A Modern Anime Streaming Platform UI**

![Animplex](https://img.shields.io/badge/React-18.3-blue?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.18-ff0055?logo=framer)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

### 🏠 **Home Page**
- **Hero Banner**: Auto-rotating featured anime with stunning visuals
- **Multiple Carousels**: Top Rated, Trending Now, Action & Adventure sections
- **Smooth Animations**: Framer Motion powered transitions

### 🔍 **Search Page**
- Real-time anime search powered by Jikan API
- Dynamic results grid with responsive design
- Empty state with beautiful illustrations

### 📺 **Anime Details Page**
- Full anime information (synopsis, rating, episodes, studios)
- Watch trailer button with YouTube embed
- Add/Remove from watchlist functionality
- Glassmorphism effects and gradient overlays

### 💾 **Watchlist / My List**
- LocalStorage-based watchlist management
- Persistent across sessions
- Grid layout with the same card components
- Toast notifications for user actions

### 🎨 **Design Language**
- **Dark Mode Base**: #0A0A0F background
- **Neon Gradients**: Purple (#6C63FF), Pink (#FF4BCD), Red (#E94560)
- **Glassmorphism Effects**: Frosted glass cards and overlays
- **Poppins Font**: Modern, clean typography
- **Responsive Design**: Mobile-first approach

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI Framework |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animation library |
| **React Router** | Client-side routing |
| **React Hot Toast** | Toast notifications |
| **Jikan API** | Anime data (MyAnimeList) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ANIMPLEX
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Build for Production
```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
ANIMPLEX/
├── public/
├── src/
│   ├── components/
│   │   ├── AnimeCard.jsx      # Reusable anime card with hover effects
│   │   ├── Navbar.jsx          # Navigation bar with search
│   │   ├── Hero.jsx            # Hero banner with auto-rotation
│   │   ├── Carousel.jsx        # Horizontal scrolling carousel
│   │   ├── Loader.jsx          # Skeleton & page loaders
│   │   └── NotFound.jsx        # 404 page
│   ├── pages/
│   │   ├── Home.jsx            # Home page with hero & carousels
│   │   ├── AnimeDetails.jsx   # Individual anime details
│   │   ├── Search.jsx          # Search functionality
│   │   └── Watchlist.jsx       # User's saved anime
│   ├── services/
│   │   └── api.js              # Jikan API & localStorage utilities
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles & Tailwind imports
├── tailwind.config.js          # Custom Tailwind theme
├── vite.config.js              # Vite configuration
└── package.json
```

---

## 🌐 API Reference

**Jikan API** - Unofficial MyAnimeList API
- Base URL: `https://api.jikan.moe/v4`
- Rate Limit: 1 request per second (handled automatically)

### Endpoints Used:
- `GET /top/anime` - Top rated anime
- `GET /anime/{id}/full` - Anime details
- `GET /anime?q={query}` - Search anime
- `GET /seasons/now` - Current season anime
- `GET /anime?genres={id}` - Anime by genre

---

## 🎨 Color Palette

```css
Background:     #0A0A0F
Secondary:      #13131A
Primary Red:    #E94560
Primary Purple: #6C63FF
Accent Pink:    #FF4BCD
```

---

## 🎯 Key Features Implemented

✅ React Router for navigation  
✅ Framer Motion page transitions  
✅ Hover animations on cards  
✅ Skeleton loaders while fetching  
✅ Toast notifications  
✅ LocalStorage for watchlist  
✅ Responsive design (mobile, tablet, desktop)  
✅ Glassmorphism effects  
✅ Custom scrollbars  
✅ Rate-limited API calls  
✅ YouTube trailer embeds  
✅ 404 & empty states  

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- **Jikan API** for providing free anime data
- **MyAnimeList** for the original data source
- **Framer Motion** for amazing animation capabilities
- **Tailwind CSS** for rapid UI development

---

**ANIMPLEX** - Where Anime Meets Cinema 🎬✨

---

## 🔮 Future Enhancements

- [ ] User authentication
- [ ] Multiple watchlist categories (Watching, Completed, Plan to Watch)
- [ ] Anime recommendations
- [ ] Filter by genre/year/type
- [ ] Dark/Light theme toggle
- [ ] Anime reviews and ratings
- [ ] Share to social media
- [ ] PWA support (offline mode)

---

### ⭐ If you like this project, give it a star!
