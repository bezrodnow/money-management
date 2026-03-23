from fastapi import FastAPI
from fastapi.responses import RedirectResponse
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.api import api_router
from app.core.config import settings

description = """
Money Management API allows you to effectively manage your personal finances. 🚀

## Accounts
- Create and list all your financial accounts.

## Transactions
- Record incomes, expenses, and track your financial history.
"""

app = FastAPI(
    title=settings.PROJECT_NAME,
    description=description,
    version="1.0.0",
)

# Configure CORS for the Angular frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", include_in_schema=False)
def read_root():
    # Automatically redirect to the interactive Swagger UI documentation
    return RedirectResponse(url="/docs")

@app.get("/health", tags=["system"])
def health_check():
    return {"status": "ok"}

app.include_router(api_router, prefix=settings.API_V1_STR)
