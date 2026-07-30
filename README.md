# Ginger Chat

Ginger Chat is a production-ready real-time one-to-one chat application built with the MERN stack. It has JWT authentication, MongoDB persistence, password hashing, live messages, typing indicators, online presence, last-seen timestamps, profiles, and a responsive dark interface.

## Features

- Secure registration, login, logout, and protected client routes
- Password hashing with bcryptjs and signed JWT sessions
- MongoDB Atlas persistence through Mongoose models
- One-to-one messaging delivered in real time via Socket.io
- Typing indicators, online status, last seen, timestamps, and auto-scroll
- Searchable users, editable profile and avatar URL support
- Responsive, accessible dark UI built with React 19, Tailwind CSS, and Lucide icons
- MVC server organization, centralized error handling, CORS configuration, graceful shutdown, and Docker support

## Folder structure

```text
GINGER/
├── client/                         # React + Vite application
│   ├── public/
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   ├── context/                 # Auth and Socket providers
│   │   ├── hooks/                   # Reusable React hooks
│   │   ├── layouts/                 # Protected application shell
│   │   ├── pages/                   # Login, signup, chat, profile, search
│   │   ├── services/                # Axios and Socket.io clients
│   │   └── utils/                   # Formatting and validation helpers
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── server/                         # Express + Socket.io API
│   ├── config/                      # Database and CORS settings
│   ├── controllers/                 # Auth, user, and message handlers
│   ├── middleware/                  # JWT and error middleware
│   ├── models/                      # User and Message Mongoose schemas
│   ├── routes/                      # API route definitions
│   ├── socket/                      # Socket.io presence and typing events
│   ├── utils/                       # Shared server utilities
│   ├── .env.example
│   ├── Dockerfile
│   └── server.js
├── docker-compose.yml
├── package.json
└── README.md
```

## Prerequisites

- Node.js 20 or newer (Node 22 recommended)
- A MongoDB Atlas database (or local MongoDB)

## Installation

1. Clone or open this repository, then install all three package sets:

   ```bash
   npm install
   npm install --prefix server
   npm install --prefix client
   ```

2. Create the server environment file:

   ```bash
   cp server/.env.example server/.env
   ```

3. Create the client environment file:

   ```bash
   cp client/.env.example client/.env
   ```

4. Update `server/.env` with your MongoDB Atlas connection string and a strong, unique JWT secret. Keep `CLIENT_URL` aligned with your frontend URL.

5. Start both apps:

   ```bash
   npm run dev
   ```

   The client runs at `http://localhost:5173`; the API and Socket.io server run at `http://localhost:5000`.

## Environment variables

### `server/.env`

| Variable | Required | Purpose |
| --- | --- | --- |
| `NODE_ENV` | No | `development` or `production`; defaults to development behavior. |
| `PORT` | No | Express/Socket.io port. Defaults to `5000`. |
| `MONGO_URI` | Yes | MongoDB Atlas connection string. |
| `JWT_SECRET` | Yes | A long, random secret used to sign JWTs. |
| `JWT_EXPIRES_IN` | No | JWT duration, e.g. `7d`. |
| `CLIENT_URL` | Yes in production | Comma-separated allowed frontend origins for CORS. |

### `client/.env`

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | Yes | Full API base URL ending in `/api`. |
| `VITE_SOCKET_URL` | No | Socket.io origin. If omitted, it is derived from `VITE_API_URL`. |

Never commit real `.env` files or secrets.

## NPM commands

| Command | Description |
| --- | --- |
| `npm run dev` | Run the client and server together. |
| `npm run client` | Run only the Vite client. |
| `npm run server` | Run only the Express server with Nodemon. |
| `npm run build` | Create a production frontend bundle. |
| `npm run start` | Run the production Express server. |
| `npm run check --prefix server` | Check server entry-point syntax. |

## API reference

All `/api/users` and `/api/messages` endpoints require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register with `name`, `email`, `password`, and optional `avatar`. |
| `POST` | `/api/auth/login` | Log in with `email` and `password`. |
| `GET` | `/api/auth/me` | Return the signed-in user. |
| `GET` | `/api/users` | List users; accepts optional `?search=`. |
| `GET` | `/api/users/:id` | Get one chat participant. |
| `PATCH` | `/api/users/profile` | Update signed-in user's `name` and/or `avatar`. |
| `GET` | `/api/messages/:id` | Get the signed-in user's conversation with user `id`. |
| `POST` | `/api/messages` | Send a message with `recipientId` and `content`. |

Logout is client-side by design: it clears the stored JWT, disconnects the Socket.io session, and returns the user to the login screen.

## Socket events

The server authenticates Socket.io connections with the same JWT. It manages a private `user:<id>` room for every account.

| Event | Direction | Purpose |
| --- | --- | --- |
| `message:new` | Server → client | Delivers a newly saved MongoDB message. |
| `typing:start` / `typing:stop` | Client ↔ server | Displays or clears the typing indicator. |
| `user:status` | Server → client | Updates online/offline and last-seen state. |

## Deployment

Deploy the frontend and backend separately or with Docker.

- **Backend:** set all `server/.env` values in your host's environment settings. Use a production MongoDB Atlas URI and set `CLIENT_URL` to the exact deployed frontend origin(s). Run `npm start` from `server`.
- **Frontend:** run `npm run build` in `client`, host `client/dist` on a static host, and configure `VITE_API_URL` and `VITE_SOCKET_URL` at build time to point to the deployed backend. Static hosts must rewrite unknown routes to `index.html` for React Router.
- **Socket.io:** use a backend host that supports WebSocket upgrades. In production, serve the API over HTTPS and use the matching HTTPS origin for `VITE_SOCKET_URL`.
- **Docker:** add the environment files described above, then run `docker compose up --build`. For production, pass the frontend Vite variables as build arguments or bake them into the deployment environment before building.

Before release, test registration and login using two browser sessions to confirm the target deployment allows WebSocket connections and both origins are present in `CLIENT_URL`.
