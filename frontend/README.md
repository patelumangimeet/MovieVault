# Assessment 2 Frontend

## Purpose
React web client for the Movie App. Provides a user interface for managing genres, movies, and reviews through the backend REST API.

## Features
- User authentication (login and register) with JWT token management
- Protected pages that require authentication
- Full CRUD for genres, movies, and reviews
- Movie search by title, sort by multiple fields, filter by status and genre
- Server-side pagination with previous/next navigation
- Client-side input validation with clear error messages
- Responsive layout using Mantine UI framework

## Install
1. Copy `.env.example` to `.env` and set the API URL:
   ```
   VITE_API_BASE_URL=https://melaleuca03.ifn666.com/api
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start development server:
   ```
   npm run dev
   ```
4. Build for production:
   ```
   npm run build
   ```

## Dependencies
| Package          | Purpose                          |
|-----------------|----------------------------------|
| react           | UI component library             |
| react-dom       | React DOM rendering              |
| react-router-dom| Client-side routing              |
| axios           | HTTP client for API calls        |
| @mantine/core   | UI component framework           |
| @mantine/hooks  | Mantine utility hooks            |
| @emotion/react  | CSS-in-JS for Mantine styling    |
| vite            | Build tool and dev server        |

## Architecture
```
index.html               ← HTML entry point with React mount (#root)
vite.config.js            ← Vite configuration
public/
  favicon.svg             ← App favicon
src/
  main.jsx                ← App bootstrap (MantineProvider, BrowserRouter, AuthProvider)
  App.jsx                 ← Route definitions and ProtectedRoute component
  context/
    AuthContext.jsx        ← Auth state management (token, login, register, logout)
  services/
    api.js                ← Axios instance with base URL and auth interceptor
  pages/
    Layout.jsx            ← AppShell with navigation bar
    Home.jsx              ← Landing page
    Login.jsx             ← Login form
    Register.jsx          ← Register form
    Genres.jsx            ← Genre management page
    Movies.jsx            ← Movie management with search/sort/pagination
    Reviews.jsx           ← Review management page
    NoPage.jsx            ← 404 page
  components/
    GenreForm.jsx         ← Genre create/edit form
    GenreItem.jsx         ← Single genre card
    GenreList.jsx         ← Genre list container
    MovieForm.jsx         ← Movie create/edit form
    MovieCard.jsx         ← Single movie card with badges
    MovieList.jsx         ← Movie list container
    MovieSearchBar.jsx    ← Search, sort, and filter controls
    PaginationControls.jsx← Page navigation (prev/next)
    ReviewForm.jsx        ← Review create/edit form
    ReviewItem.jsx        ← Single review card
    ReviewList.jsx        ← Review list container
```

## Contribution
1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit changes with descriptive messages.
4. Open a pull request describing the changes.

## Issue Reporting
Open an issue with:
- Steps to reproduce the problem
- Expected vs actual behaviour
- Browser and OS information
- Screenshots if applicable
