# Mini E-Commerce

A minimal e-commerce application using React (functional components, Context API), Express backend, and Docker.

## Tech Stack

- **Frontend:** Vite + React (functional components, Context API)
- **Backend:** Node.js + Express, Joi validation
- **Data:** In-memory (MongoDB optional)
- **Docker:** Multi-stage Dockerfiles + docker-compose

## Getting Started (Local)

### Backend

```powershell
cd backend
npm install
npm run dev
```

Server runs on `http://localhost:5000`.

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

## Run with Docker

```powershell
docker-compose up --build
```

Frontend: `http://localhost:3000` | Backend API: `http://localhost:5000`

```powershell
docker-compose down
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /products | List products (supports `q`, `category`, `sort`, `page`, `limit`) |
| GET | /products/:id | Single product |
| POST | /cart | Submit cart (`{ items: [{ productId, quantity }] }`) |

## Folder Structure

```
├── backend/          # Express API
│   └── src/
│       ├── data/         # In-memory product data
│       ├── middleware/    # Validation & error handling
│       ├── models/       # Mongoose schemas
│       └── routes/       # API routes
├── frontend/         # React app (Vite)
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── context/      # Cart & Auth context providers
│       ├── pages/        # Page-level components
│       └── utils/        # Helper functions
└── docker-compose.yml
```

## Environment Variables

Create `backend/.env`:

```
PORT=5000
JWT_SECRET=your-secret-key
```

## Notes

- The Vite dev server proxies API calls to `localhost:5000`.
- In Docker, nginx handles the API proxy to the backend container.
- To enable MongoDB, set `MONGO_URI` in `backend/.env`.
