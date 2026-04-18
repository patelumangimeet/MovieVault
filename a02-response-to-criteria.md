# a02-response-to-criteria

---

## REST API (25 marks)

### Core: Application architecture (0.5 mark)
- **Description:** Layered architecture with server.js entry point, src/ containing controllers, middleware, models, and routes directories. Nested routers used via routes/index.js.
- **Relevant files:** backend/server.js, backend/src/routes/index.js, backend/package.json, backend/README.md, backend/API-collection.json
- **Video timestamp:** TODO

### Core: Data model (4 marks)
- **Description:** Four Mongoose models (User, Genre, Movie, Review) with three one-to-many relationships: User→Genres, Genre→Movies, Movie→Reviews. All schemas use refs for relationships.
- **Relevant files:** backend/src/models/user.js, backend/src/models/genre.js, backend/src/models/movie.js, backend/src/models/review.js
- **Video timestamp:** TODO

### Core: Data interface (6 marks)
- **Description:** 15 CRUD endpoints (5 per entity for Genre, Movie, Review) plus 2 auth endpoints. Uses appropriate HTTP methods and status codes. Protected routes require JWT. Demonstrated with Postman/Hoppscotch.
- **Relevant files:** backend/src/routes/*.js, backend/src/controllers/*.js, backend/API-collection.json
- **Video timestamp:** TODO

### Core: Deployment to web server (2.5 marks)
- **Description:** Application deployed on melaleuca03.ifn666.com. Caddy reverse proxy directs /api/* to backend (port 5000) and all other traffic to frontend (port 3000).
- **Relevant files:** Caddyfile
- **Video timestamp:** TODO

### Additional 1: Authentication (3 marks)
- **Description:** JWT-based authentication with register and login endpoints. Protected routes (POST, PUT, DELETE) require valid Bearer token. Ownership enforced on mutations — users can only modify their own data.
- **Relevant files:** backend/src/controllers/auth.js, backend/src/middleware/authenticateWithJwt.js, backend/src/routes/auth.js
- **Video timestamp:** TODO

### Additional 2: Input validation (3 marks)
- **Description:** Validation on all mutation endpoints: required fields, numeric ranges (rating 1-5, score 1-5), enum values (status: watchlist/watched), valid MongoDB ObjectIds. Erroneous input returns 400 with descriptive error message.
- **Relevant files:** backend/src/controllers/movie.js, backend/src/controllers/review.js, backend/src/controllers/genre.js, backend/src/controllers/auth.js, backend/src/middleware/validateMongoId.js
- **Video timestamp:** TODO

### Additional 3: Search and sort (3 marks)
- **Description:** Movies support search by title (?search=), sort by title/releaseYear/rating/createdAt (?sortBy=&order=), filter by status and genre. Genres support search by name. Implemented at the data layer with MongoDB regex and sort. No-result responses return empty arrays.
- **Relevant files:** backend/src/controllers/movie.js, backend/src/controllers/genre.js
- **Video timestamp:** TODO

### Additional 4: Pagination (3 marks)
- **Description:** Movies support pagination (?page=&limit=). Uses MongoDB skip/limit at the data layer. Navigation links provided via HTTP Link header (rel="prev", rel="next"). Total count in X-Total-Count header. Query params validated by middleware.
- **Relevant files:** backend/src/controllers/movie.js, backend/src/middleware/validatePaginateQueryParams.js
- **Video timestamp:** TODO

---

## Web Client (25 marks)

### Core: Application architecture (1 mark)
- **Description:** Vite + React project with .env, index.html, package.json, vite.config.js, public/ with favicon.svg, and organised src/ with components, context, pages, and services directories.
- **Relevant files:** frontend/package.json, frontend/vite.config.js, frontend/index.html, frontend/.env.example, frontend/src/App.jsx, frontend/src/main.jsx
- **Video timestamp:** TODO

### Core: User interface design (3 marks)
- **Description:** Clean UI built with Mantine component library. Consistent layout with AppShell navigation. Forms use labeled inputs with clear error messages. Cards display data in a structured, readable format.
- **Relevant files:** frontend/src/pages/Layout.jsx, frontend/src/pages/Home.jsx, frontend/src/components/*.jsx
- **Video timestamp:** TODO

### Core: React (5 marks)
- **Description:** Bespoke reusable components (MovieCard, MovieSearchBar, PaginationControls, GenreItem, ReviewItem, etc.). State managed with useState for local state and useContext for auth. React Router (BrowserRouter) for navigation with protected routes.
- **Relevant files:** frontend/src/components/*.jsx, frontend/src/context/AuthContext.jsx, frontend/src/App.jsx, frontend/src/pages/*.jsx
- **Video timestamp:** TODO

### Core: API integration (4 marks)
- **Description:** All core functionality driven by own REST API via axios service. Auth token attached via request interceptor. Pages fetch, create, update, and delete data through the API.
- **Relevant files:** frontend/src/services/api.js, frontend/src/pages/Movies.jsx, frontend/src/pages/Genres.jsx, frontend/src/pages/Reviews.jsx
- **Video timestamp:** TODO

### Additional 1: Authentication (3 marks)
- **Description:** Login and register pages with token management via AuthContext. Token stored in localStorage and attached to API requests. Protected routes redirect unauthenticated users to login.
- **Relevant files:** frontend/src/context/AuthContext.jsx, frontend/src/pages/Login.jsx, frontend/src/pages/Register.jsx, frontend/src/App.jsx
- **Video timestamp:** TODO

### Additional 2: Input validation (3 marks)
- **Description:** Client-side validation with labeled inputs and clear error messages for empty fields, invalid year, invalid score/rating, and login errors. Server error messages also displayed to the user.
- **Relevant files:** frontend/src/pages/Login.jsx, frontend/src/pages/Register.jsx, frontend/src/components/MovieForm.jsx, frontend/src/components/ReviewForm.jsx, frontend/src/components/GenreForm.jsx
- **Video timestamp:** TODO

### Additional 3: Search and sort (3 marks)
- **Description:** MovieSearchBar component with search input, status filter, sort field selection, and sort order. Calls server-side search/sort via query parameters. Genre search also supported.
- **Relevant files:** frontend/src/components/MovieSearchBar.jsx, frontend/src/pages/Movies.jsx, frontend/src/pages/Genres.jsx
- **Video timestamp:** TODO

### Additional 4: Pagination (3 marks)
- **Description:** PaginationControls component with previous/next navigation and page display. Uses server-side pagination — only fetches one page of data at a time to minimise bandwidth.
- **Relevant files:** frontend/src/components/PaginationControls.jsx, frontend/src/pages/Movies.jsx
- **Video timestamp:** TODO

---

## Not attempted
- File uploads
- Third-party APIs
- Responsive design
- Advanced middleware
- Upon request
