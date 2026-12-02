# CineVault — Movie Search & Watchlist App

A responsive React web application to search movies, series, and episodes using the OMDb API, explore full movie details, and manage a persistent personal watchlist.

## Live Demo
- **Deployed App:** https://movie-watchlist-app.vercel.app *(update after Vercel deploy)*

## Features
- **Debounced Search:** 500ms debounced search input to avoid redundant API calls
- **Filters & Pagination:** Filter by type (`Movie`, `Series`, `Episode`) and release year with page navigation
- **Movie Details Page:** Full plot, cast, director, genre, runtime, awards, and IMDb rating
- **Persistent Watchlist:** Add/remove titles stored in `localStorage` with a live Navbar counter
- **UI States:** Loading spinner, empty states, poster fallbacks, and API error handling
- **Secure Config:** API key stored in `.env` and excluded via `.gitignore`

## Tech Stack
- React (Vite)
- React Router DOM
- OMDb REST API
- Lucide React Icons
- Custom Responsive CSS

## Screenshots
### Discover & Search
![Home Page](screenshots/home.png)

### Movie Details
![Movie Details](screenshots/details.png)

### Watchlist
![Watchlist](screenshots/watchlist.png)

## Local Setup
1. Clone the repository: `git clone https://github.com/haashyan-lab/movie-watchlist-app.git`
2. Open the project folder: `cd movie-watchlist-app`
3. Install dependencies: `npm install`
4. Create a `.env` file from `.env.example` and add: `VITE_OMDB_API_KEY=your_omdb_api_key_here`
5. Start the development server: `npm run dev`
