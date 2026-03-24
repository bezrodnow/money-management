from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select
from app import crud, schemas
from app.api import deps

router = APIRouter()

@router.get("/", response_model=List[schemas.Account])
def read_accounts(
    db: Session = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
) -> Any:
    """Retrieve accounts."""
    accounts = crud.account.get_multi(db, skip=skip, limit=limit)
    return accounts

from app.models.user import User

@router.post("/", response_model=schemas.Account)
def create_account(
    *,
    db: Session = Depends(deps.get_db),
    account_in: schemas.AccountCreate,
) -> Any:
    """Create new account."""
    # Note: user_id should be populated from the current authenticated user context
    # We will simulate a user_id=1 for now in data persistence if needed.
    
    # Ensure dummy user exists to satisfy foreign key constraints
    user = db.get(User, 1)
    if not user:
        user = User(id=1, email="admin@example.com", hashed_password="dummy")
        db.add(user)
        db.commit()

    account = crud.account.create_with_owner(db=db, obj_in=account_in, user_id=1)
    return account

@router.delete("/{id}", response_model=schemas.Account)
def delete_account(
    *,
    db: Session = Depends(deps.get_db),
    id: int,
) -> Any:
    """Delete an account if its balance is 0 (sets is_active=False)."""
    account = crud.account.get(db=db, id=id)
    if not account:
        raise HTTPException(status_code=404, detail="Account not found")
    
    if account.balance != 0:
        raise HTTPException(status_code=400, detail="Cannot delete an account with a non-zero balance")
    
    crud.account.update(db=db, db_obj=account, obj_in={"is_active": False})
    return account
