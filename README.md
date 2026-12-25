# K-Pop Concerts

## Team Members

- Sadeel Al Harahshah - 2338076
- Raghad Hussein Dakhalala Alsbehat - 2338089

## Project Summary

K-Pop Concerts is a full-stack MERN web application for browsing and
managing K-pop concerts. Visitors can search, filter and sort concerts.
Registered users can add concerts and edit or delete the concerts they
own. The main resource is the concert (artist, tour, type, city,
country, venue, date, price, description, image).

**Current status:** Milestone 1 (React SPA) and Milestone 2 (Express API,
MongoDB Atlas, session authentication, owner-only edit/delete, React
connected to the API, deployed on Render) are implemented.

## Main Features

- Search by artist or city, filter by type, sort (default order, date,
  price, artist) and a Reset button
- Loading, error and empty ("No concerts match your search") states
- User registration, login and logout using session cookies; passwords
  are hashed with bcrypt
- Add a concert (logged-in users only)
- Edit and delete a concert (owner only; the server also enforces this)
- Optional image URL for each concert
- Responsive layout for desktop and mobile

## Technologies

- React, Vite and React Router
- Node.js and Express
- MongoDB Atlas and Mongoose
- express-session with connect-mongo, bcryptjs, cors, dotenv
- Render (deployment)

## API Endpoints

| Method | Endpoint | Access |
| --- | --- | --- |
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| POST | /api/auth/logout | Logged-in user |
| GET | /api/auth/me | Current session user |
| GET | /api/concerts | Public |
| GET | /api/concerts/:id | Public |
| POST | /api/concerts | Logged-in user |
| PUT | /api/concerts/:id | Owner only |
| DELETE | /api/concerts/:id | Owner only |

Note: updating or deleting a concert that does not exist or is not owned
by the current user returns 404.

## Local Setup

### Server

1. Open the `server` folder.
2. Run `npm install`.
3. Create a local `server/.env` file based on `server/.env.example`.
4. Run `npm run dev` (the API runs on port 5000 by default).

### Client

1. Open the `client` folder.
2. Run `npm install`.
3. Create a local `client/.env` file that sets `VITE_API_URL` to the API
   address (for local development, `http://localhost:5000`).
4. Run `npm run dev` (the app runs on http://localhost:5173).

## Environment Variables

Names only. Real values are never committed to the repository.

Server (`server/.env`):

- `MONGODB_URI`
- `SESSION_SECRET`
- `CLIENT_URL`
- `PORT`
- `NODE_ENV` (set to `production` on Render)

Client (`client/.env`):

- `VITE_API_URL`

## Deployed URLs

- React application: https://k-pop-concerts.onrender.com
- API base URL: https://kpop-api-8ycp.onrender.com

Note: the API runs on the Render free plan and goes to sleep after about
15 minutes without requests. The first request can take up to about a
minute while it wakes up. If concerts do not load at first, wait a
moment and refresh the page.

## Contribution Summary

Raghad: React application structure, Home page and components, Login and
Register pages, Header and AuthContext, Express server setup, MongoDB
connection, authentication and sessions, connecting React to the API,
merging branches, styling and testing.

Sadeel: Concert model and CRUD routes, owner protection, image support,
Add and Edit concert pages, Edit/Delete buttons, About page, concert
data and images, Reset button, documentation and testing.

See `contribution-summary.md` for details.

## AI Use

See `AI-USE.md`.