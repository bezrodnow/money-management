from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import crud, schemas
from app.api import deps
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[schemas.Budget])
def read_budgets(
    db: Session = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
) -> Any:
    """Retrieve budgets."""
    budgets = crud.budget.get_multi(db, skip=skip, limit=limit)
    return budgets

@router.post("/", response_model=schemas.Budget)
def create_budget(
    *,
    db: Session = Depends(deps.get_db),
    budget_in: schemas.BudgetCreate,
) -> Any:
    """Create new budget."""
    user = db.get(User, 1)
    if not user:
        user = User(id=1, email="admin@example.com", hashed_password="dummy")
        db.add(user)
        db.commit()

    budget = crud.budget.create_with_owner(db=db, obj_in=budget_in, user_id=1)
    return budget

@router.delete("/{id}", response_model=schemas.Budget)
def delete_budget(
    *,
    db: Session = Depends(deps.get_db),
    id: int,
) -> Any:
    """Delete a budget."""
    budget = crud.budget.get(db=db, id=id)
    if not budget:
        raise HTTPException(status_code=404, detail="Budget not found")
    budget = crud.budget.remove(db=db, id=id)
    return budget
