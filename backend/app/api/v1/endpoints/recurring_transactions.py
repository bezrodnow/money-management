from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import crud, schemas
from app.api import deps
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[schemas.RecurringTransaction])
def read_recurring_transactions(
    db: Session = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
) -> Any:
    """Retrieve recurring transactions."""
    recurring_transactions = crud.recurring_transaction.get_multi(db, skip=skip, limit=limit)
    return recurring_transactions

@router.post("/", response_model=schemas.RecurringTransaction)
def create_recurring_transaction(
    *,
    db: Session = Depends(deps.get_db),
    recurring_transaction_in: schemas.RecurringTransactionCreate,
) -> Any:
    """Create new recurring transaction."""
    user = db.get(User, 1)
    if not user:
        user = User(id=1, email="admin@example.com", hashed_password="dummy")
        db.add(user)
        db.commit()

    recurring_transaction = crud.recurring_transaction.create_with_owner(db=db, obj_in=recurring_transaction_in, user_id=1)
    return recurring_transaction

@router.delete("/{id}", response_model=schemas.RecurringTransaction)
def delete_recurring_transaction(
    *,
    db: Session = Depends(deps.get_db),
    id: int,
) -> Any:
    """Delete a recurring transaction."""
    recurring_transaction = crud.recurring_transaction.get(db=db, id=id)
    if not recurring_transaction:
        raise HTTPException(status_code=404, detail="Recurring transaction not found")
    recurring_transaction = crud.recurring_transaction.remove(db=db, id=id)
    return recurring_transaction
