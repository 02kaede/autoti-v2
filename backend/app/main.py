from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.db import engine, Base
from .api import employees, contracts, assets

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AutoTI API v2",
    description="Backend profissional para o sistema AutoTI",
    version="2.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(employees.router)
app.include_router(contracts.router)
app.include_router(assets.router)

@app.get("/")
def root():
    return {"message": "Bem-vindo ao AutoTI API v2! Acesse /docs para a documentação."}
