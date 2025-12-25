# 🦎 Extinction Clock

**Making Extinction Tangible** — A biodiversity awareness web application that shows users endangered species in their area, tracks recent sightings, calculates estimated "time remaining" based on population decline rates, and allows citizen scientists to log their own sightings.

> *The clock is ticking. Every sighting matters.*

---

## Features

- **Real-time Extinction Countdown**: See live countdowns to estimated extinction based on population decline rates
- **Location-based Species Discovery**: Find endangered species near your location
- **Interactive Mapping**: Visualize species ranges and recent sightings on an interactive map
- **Citizen Science**: Log your wildlife observations and contribute to conservation efforts
- **Comprehensive Species Data**: Integration with IUCN Red List and eBird APIs
- **Responsive Design**: Works seamlessly on desktop and mobile devices

---

## Tech Stack

### Backend
- **Framework**: FastAPI
- **Package Manager**: uv (NOT pip, NOT poetry)
- **Python Version**: 3.11+
- **Database**: PostgreSQL with SQLAlchemy ORM + Alembic migrations
- **Caching**: Redis for API response caching
- **API Integrations**: IUCN Red List API, eBird API, OpenCage Geocoding

### Frontend
- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Maps**: Leaflet with React-Leaflet
- **HTTP Client**: Axios with React Query for caching

### Infrastructure
- **Containerization**: Docker + Docker Compose
- **Environment**: .env files for configuration

---

## Project Structure

```
extinction-clock/
├── backend/
│   ├── app/
│   │   ├── models/          # SQLAlchemy database models
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── api/             # API route handlers
│   │   ├── services/        # Business logic & external APIs
│   │   ├── main.py          # FastAPI app entry
│   │   ├── config.py        # Settings/environment
│   │   └── database.py      # DB connection
│   ├── alembic/             # Database migrations
│   ├── pyproject.toml       # uv/Python dependencies
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript types
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Quick Start

### Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local development)
- Python 3.11+ (for local development)
- uv (for Python package management)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd extinction-clock
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
# Required for full functionality
IUCN_API_TOKEN=your_iucn_token_here
EBIRD_API_KEY=your_ebird_key_here
OPENCAGE_API_KEY=your_opencage_key_here
```

**Getting API Keys:**
- **IUCN Red List**: Register at https://apiv3.iucnredlist.org/
- **eBird**: Request at https://ebird.org/api/keygen
- **OpenCage**: Sign up at https://opencagedata.com/

### 3. Start with Docker Compose

```bash
docker-compose up --build
```

This will start:
- **Backend API**: http://localhost:8000
- **Frontend**: http://localhost:5173
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379

### 4. Initialize the Database

In a new terminal:

```bash
# Access the backend container
docker-compose exec backend bash

# Run Alembic migrations
.venv/bin/alembic upgrade head
```

### 5. Access the Application

- **Frontend**: http://localhost:5173
- **API Docs**: http://localhost:8000/docs
- **API**: http://localhost:8000

---

## Development Setup

### Backend Development (without Docker)

```bash
cd backend

# Install uv if not already installed
pip install uv

# Create virtual environment and install dependencies
uv venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
uv pip install -e .

# Run database migrations
alembic upgrade head

# Start the development server
uvicorn app.main:app --reload --port 8000
```

### Frontend Development (without Docker)

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

---

## API Endpoints

### Species
- `GET /api/v1/species/` - List all species (paginated, filterable)
- `GET /api/v1/species/{id}` - Get species details with extinction countdown
- `GET /api/v1/species/nearby` - Get endangered species near coordinates
- `GET /api/v1/species/search/{query}` - Search species by name

### Sightings
- `GET /api/v1/sightings/` - List sightings (paginated, filterable)
- `POST /api/v1/sightings/` - Log a new sighting
- `GET /api/v1/sightings/feed` - Community sighting feed
- `GET /api/v1/sightings/nearby` - Recent sightings near location

### Location
- `GET /api/v1/location/geocode` - Forward geocoding
- `GET /api/v1/location/reverse` - Reverse geocoding
- `GET /api/v1/location/hotspots` - Nearby birding hotspots

### Stats
- `GET /api/v1/stats/global` - Global extinction statistics
- `GET /api/v1/stats/countdown` - Most urgent countdowns

---

## Extinction Calculator

The heart of the application is the extinction calculator, which uses an exponential decay model to estimate extinction timelines:

**Formula**: `P(t) = P0 * e^(-rt)`

Where:
- `P0` = current population
- `r` = annual decline rate
- `t` = time in years

The calculator determines when a population will reach the Minimum Viable Population (MVP) threshold, which varies by taxonomic class:
- Birds (Aves): 250
- Mammals: 500
- Reptiles: 200
- Amphibians: 500

**Urgency Levels**:
- **Critical**: < 10 years remaining
- **High**: 10-25 years
- **Medium**: 25-50 years
- **Low**: > 50 years

---

## Data Sources

- **IUCN Red List**: Conservation status, population data, threats
- **eBird**: Real-time bird sighting data
- **OpenCage**: Geocoding for location services
- **Community**: Citizen science sightings from users

---

## Contributing

We welcome contributions! Please note:

1. All API integrations should respect rate limits
2. Cache API responses appropriately (24hr for IUCN, 5min for sightings)
3. Follow existing code patterns and TypeScript types
4. Test extinction calculations thoroughly
5. Ensure responsive design works on mobile

---

## Important Notes

### Data Accuracy Disclaimer

Extinction projections are estimates based on available data and mathematical models, not guarantees. Population dynamics are complex and influenced by many factors including conservation efforts, habitat changes, climate, and disease.

### API Rate Limits

- **IUCN Red List**: Respect their rate limits, cache aggressively (24hr recommended)
- **eBird**: 100 requests/minute maximum
- **OpenCage**: 2,500 requests/day on free tier

### Emotional Design

This app deals with potentially distressing content (extinction). We've included:
- Hopeful messaging about conservation successes
- Action items users can take
- Links to conservation organizations

---

## Deployment

For production deployment:

1. Update environment variables with production credentials
2. Set `DEBUG=false`
3. Use strong `SECRET_KEY`
4. Configure proper CORS origins
5. Set up SSL/TLS certificates
6. Use production-grade database (managed PostgreSQL)
7. Set up monitoring and logging

---

## License

MIT License - See LICENSE file for details

---

## Acknowledgments

- IUCN Red List for conservation status data
- eBird for bird observation data
- OpenCage for geocoding services
- All citizen scientists contributing sightings

---

**The clock is ticking. Every sighting matters.**

For issues or questions, please open an issue on GitHub.
