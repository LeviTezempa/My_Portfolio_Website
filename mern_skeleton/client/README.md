# Levi's Portfolio

A responsive personal portfolio built with React and Vite. The site gives visitors
a place to learn about my background, education, services, projects, and ways to
get in touch.

## Features

- Portfolio pages backed by the projects, qualifications, and services APIs
- Contact form submissions saved through the contacts API
- User registration and sign-in
- Role-protected admin dashboard with CRUD forms for projects, education, services, and contact messages
- Client-side navigation with React Router

## Tech Stack

- React 19
- React Router
- Vite
- JavaScript, HTML, and CSS

## Run the Full Stack Locally

From `mern_skeleton`:

```bash
npm install
npm --prefix client install
```

Copy `.env.example` to `.env`, configure MongoDB and the admin credentials, then seed the admin account and start both applications:

```bash
npm run seed:admin
npm run seed:portfolio
npm run dev
```

The portfolio seed inserts missing default projects, education records, and
services without overwriting existing entries.
The backend seed scripts are kept in `server/seeds/`.

Open the Vite URL (normally `http://localhost:5173`). The Vite development server proxies API calls to the backend on port `5000`.

New registrations are assigned the `user` role. Sign in with the seeded admin account to see the Admin link and manage projects, education records, services, and contact messages. Regular users can view portfolio pages but cannot access admin operations.

## Available Scripts

```bash
npm run dev           # Start both applications
npm run server        # Start the backend only
npm run client        # Start the frontend only
npm run lint          # Lint backend and frontend
npm run lint:server   # Lint backend only
npm run lint:client   # Lint frontend only
npm run seed:portfolio # Seed missing default portfolio content
npm run test          # Run backend tests
npm run build         # Build the frontend
```


## Deployment

When deploying the frontend and backend on separate hosts, set `VITE_API_BASE_URL` in the frontend environment to the backend origin. Set `CLIENT_ORIGIN` in the backend environment to the frontend origin, and configure the production `JWT_SECRET`.

The Vercel and Netlify configurations include client-side route fallbacks. The frontend API base URL must point to a deployed backend; the local Vite proxy is development-only.