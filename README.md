# ShopVerse - E-Commerce Platform

A modern, scalable e-commerce application built with React and Node.js. ShopVerse demonstrates clean code architecture, responsive design, and professional development practices.

## Features

- **Product Listing** - Browse products with search, filtering, and sorting
- **Shopping Cart** - Add/remove items, update quantities, apply coupons
- **Wishlist** - Save favorite products
- **Dark Mode** - Toggle between light and dark themes
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Real-time Updates** - Cart syncs with localStorage
- **Smooth Animations** - Fluid transitions and micro-interactions

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Custom CSS |
| Backend | Node.js, Express |
| Validation | Joi |
| Docker | Multi-stage builds, nginx |
| Optional | MongoDB (for production) |

## Quick Start

### Prerequisites

- Node.js 18+
- Docker & Docker Compose (optional)

### Local Development

```bash
# Start backend
cd backend
npm install
npm run dev

# In another terminal, start frontend
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000`

### Docker Deployment

```bash
# Build and start all services
docker-compose up --build

# Run in detached mode
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

**URLs after Docker start:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5001

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | List products with filters |
| GET | `/products/:id` | Single product details |
| POST | `/cart` | Validate cart items |
| GET | `/health` | Health check |

### Query Parameters (Products)

- `q` - Search query
- `category` - Filter by category
- `minPrice` / `maxPrice` - Price range
- `sort` - `price_asc`, `price_desc`, `rating_desc`
- `page` / `limit` - Pagination

## Project Structure

```
naksh-assignment/
├── backend/                    # Express API server
│   ├── src/
│   │   ├── data/           # In-memory product data
│   │   ├── middleware/     # Auth, validation, error handling
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API route handlers
│   │   └── index.js        # Server entry point
│   ├── Dockerfile
│   └── package.json
│
├── frontend/                   # React SPA
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React Context providers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Route pages
│   │   ├── utils/          # Helper functions
│   │   ├── App.jsx         # Root component
│   │   └── styles.css      # Global styles
│   ├── Dockerfile
│   ├── nginx.conf           # Production server config
│   └── vite.config.js
│
├── docker-compose.yml         # Orchestrates all services
└── README.md
```

## Environment Variables

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your-secret-key
MONGO_URI=mongodb://localhost:27017/shopverse
```

## Docker Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Docker Network                    │
│                    (appnet)                          │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌─────────────────┐      ┌─────────────────────┐ │
│  │   Frontend      │      │      Backend         │ │
│  │   (nginx:80)    │─────▶│   (node:5000)        │ │
│  │                 │      │                      │ │
│  │  - Static files │      │  - REST API          │ │
│  │  - API proxy    │      │  - In-memory data    │ │
│  │  - SPA routing  │      │  - Validation        │ │
│  └─────────────────┘      └─────────────────────┘ │
│                                                     │
└─────────────────────────────────────────────────────┘
```

## Code Quality

- **Functional Components** - All React components use hooks
- **Context API** - Global state management (Cart, Wishlist, Theme, Toast)
- **Custom Hooks** - Reusable logic (useRecentlyViewed, useKeyboard)
- **No UI Libraries** - Pure CSS for complete control
- **Error Handling** - Centralized middleware with proper error responses
- **Validation** - Joi schema validation on all inputs

## Scaling Considerations

1. **Database** - Switch from in-memory to MongoDB by setting `MONGO_URI`
2. **Caching** - Add Redis for product caching
3. **Session Storage** - Replace localStorage with server-side sessions
4. **CDN** - Serve static assets through CDN
5. **Horizontal Scaling** - Backend is stateless and ready for load balancers

## License

MIT License - Built for learning and demonstration purposes.

---

Built with ❤️ by Yash Pratap
