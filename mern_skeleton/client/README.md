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

## Run Cypress End-to-End Tests

From `mern_skeleton`, run:

```bash
npm run cypress:run
```

The command starts the frontend, waits for it to be ready, runs the test, and
stops the frontend afterward. The test visits the portfolio as a guest, checks
the main pages, and submits a contact message against mocked API responses.
Cypress uses port `5174`, so a separate development server on port `5173` can
remain running.
Cypress saves the screenshot and video under `cypress/screenshots/` and
`cypress/videos`. Run `npm run cypress:open` to use the interactive runner;
it also starts the frontend automatically.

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
npm run cypress:run   # Run Cypress E2E tests
npm run cypress:open  # Open Cypress interactively
```


## Deploy to Render

The repository-root `render.yaml` configures one Render Node web service. It
builds the Vite client and serves the frontend and API from the same origin, so
no separate frontend service or production CORS configuration is needed.

1. Create a MongoDB database (for example, MongoDB Atlas) and copy its connection
   string. Ensure the database user has access and Atlas network access permits
   connections from your Render service. For a restricted Atlas IP allowlist,
   add the outbound IP ranges shown under your Render service's **Connect >
   Outbound**; avoid allowing all IPs unless you knowingly accept that exposure.
2. Push this repository, including `render.yaml`, to GitHub.
3. In Render, choose **New > Blueprint**, connect the repository, and apply the
   Blueprint. When prompted, provide `MONGODB_URI`; Render generates
   `JWT_SECRET`.
4. Seed the admin account and default portfolio content once. Paid Render web
   services can use the Render Shell:

   ```sh
   read -rsp "Admin password: " ADMIN_PASSWORD; echo
   export ADMIN_EMAIL=your-admin-email@example.com
   export ADMIN_PASSWORD
   npm run seed:admin
   unset ADMIN_PASSWORD
   npm run seed:portfolio
   ```

   Free Render services do not provide Shell access. Instead, run these scripts
   from your local `mern_skeleton` directory with your production MongoDB URI,
   `JWT_SECRET`, and admin credentials set in your untracked `.env`. Allow your
   current IP in Atlas while seeding, then remove that temporary allowlist entry.
   Keep credentials private. The portfolio seed can be rerun safely; only rerun
   the admin seed when you intend to set or reset the admin password.

Render supplies `PORT`; the server binds to it. Production startup requires
`MONGODB_URI` and a `JWT_SECRET` of at least 32 characters. For a separate
frontend host, set `VITE_API_BASE_URL` at build time and set the backend's
`CLIENT_ORIGIN` to the frontend origin.

The Blueprint uses Render's Free plan to avoid unexpected charges. Free web
services spin down after inactivity, so the first request can take about a
minute to wake up. Use a paid instance if you need always-on or production
availability.