# Assessment 2 Backend

## Purpose
Backend REST API for a Movie App built with Node.js, Express, and MongoDB. Supports authentication, genres, movies, and reviews with full CRUD operations.

## Features
- JWT authentication (register and login)
- CRUD endpoints for genres, movies, and reviews (15 total)
- Input validation on all mutation endpoints
- Search and sort on movies and genres
- Pagination on movies with Link header navigation
- MongoDB ObjectId validation middleware
- Centralised error handling

## API Endpoints

### Auth
| Method | Endpoint             | Description         | Auth |
|--------|----------------------|---------------------|------|
| POST   | /api/auth/register   | Register a new user | No   |
| POST   | /api/auth/login      | Login and get token | No   |

### Genres
| Method | Endpoint         | Description                        | Auth |
|--------|------------------|------------------------------------|------|
| GET    | /api/genres      | Get all genres (search via ?search)| No   |
| GET    | /api/genres/:id  | Get genre by ID                    | No   |
| POST   | /api/genres      | Create a genre                     | Yes  |
| PUT    | /api/genres/:id  | Update a genre (owner only)        | Yes  |
| DELETE | /api/genres/:id  | Delete a genre (owner only)        | Yes  |

### Movies
| Method | Endpoint         | Description                                         | Auth |
|--------|------------------|-----------------------------------------------------|------|
| GET    | /api/movies      | Get all movies (search, sort, filter, pagination)   | No   |
| GET    | /api/movies/:id  | Get movie by ID                                     | No   |
| POST   | /api/movies      | Create a movie                                      | Yes  |
| PUT    | /api/movies/:id  | Update a movie (owner only)                         | Yes  |
| DELETE | /api/movies/:id  | Delete a movie (owner only)                         | Yes  |

**Movie query parameters:** `search`, `sortBy` (title, releaseYear, rating, createdAt), `order` (asc, desc), `status` (watchlist, watched), `genre` (ObjectId), `page`, `limit`

### Reviews
| Method | Endpoint          | Description                  | Auth |
|--------|-------------------|------------------------------|------|
| GET    | /api/reviews      | Get all reviews              | No   |
| GET    | /api/reviews/:id  | Get review by ID             | No   |
| POST   | /api/reviews      | Create a review              | Yes  |
| PUT    | /api/reviews/:id  | Update a review (owner only) | Yes  |
| DELETE | /api/reviews/:id  | Delete a review (owner only) | Yes  |

## Install
1. Copy `.env.example` to `.env` and set values:
   ```
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/assessment2
   JWT_SECRET=your-secret-key
   JWT_EXPIRES_IN=1d
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```
4. For development with auto-reload:
   ```
   npm run dev
   ```

## Dependencies
| Package      | Purpose                        |
|-------------|--------------------------------|
| express     | Web framework                  |
| mongoose    | MongoDB ODM                    |
| jsonwebtoken| JWT creation and verification  |
| bcryptjs    | Password hashing               |
| dotenv      | Environment variable loading   |
| cors        | Cross-origin resource sharing  |
| morgan      | HTTP request logging           |
| nodemon     | Auto-restart in development    |

## Architecture
```
server.js              ← Entry point: Express app, MongoDB connection
src/
  models/              ← Mongoose schemas and models
    user.js            ← User entity (username, passwordHash)
    genre.js           ← Genre entity (name, description, author)
    movie.js           ← Movie entity (title, year, status, rating, genre, author)
    review.js          ← Review entity (content, score, movie, author)
  controllers/         ← Business logic for each entity
    auth.js            ← Register and login handlers
    genre.js           ← Genre CRUD handlers
    movie.js           ← Movie CRUD with search/sort/pagination
    review.js          ← Review CRUD handlers
  routes/              ← Express routers and endpoint mapping
    index.js           ← Root router mounting all sub-routers
    auth.js            ← /api/auth routes
    genre.js           ← /api/genres routes
    movie.js           ← /api/movies routes
    review.js          ← /api/reviews routes
  middleware/           ← Reusable middleware
    authenticateWithJwt.js       ← JWT token verification
    validateMongoId.js           ← MongoDB ObjectId param validation
    validatePaginateQueryParams.js ← Pagination query validation
    errorHandler.js              ← 404 and error response handlers
```

### Data Relationships
- One User → many Genres (author field)
- One Genre → many Movies (genre reference)
- One Movie → many Reviews (movie reference)

## Contribution
1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit changes with descriptive messages.
4. Open a pull request describing the changes.

## Issue Reporting
Open an issue with:
- Steps to reproduce the problem
- Expected vs actual behaviour
- Screenshots or error messages if applicable
