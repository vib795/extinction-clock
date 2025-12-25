"""Main FastAPI application entry point"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.config import settings
from app.database import engine, Base
from app.api.router import api_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan events"""
    # Startup
    print("🦎 Extinction Clock API starting up...")
    print(f"   Debug mode: {settings.debug}")
    print(f"   CORS origins: {settings.cors_origins}")
    yield
    # Shutdown
    print("🦎 Extinction Clock API shutting down...")


app = FastAPI(
    title="Extinction Clock API",
    description="Biodiversity awareness API - Making extinction tangible",
    version="0.1.0",
    lifespan=lifespan,
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API router
app.include_router(api_router, prefix="/api/v1")


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "🦎 Extinction Clock API",
        "tagline": "The clock is ticking. Every sighting matters.",
        "docs": "/docs",
        "version": "0.1.0",
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "version": "0.1.0"}
