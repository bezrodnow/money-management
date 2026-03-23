from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import crud, schemas
from app.api import deps

router = APIRouter()

@router.get("/", response_model=List[schemas.Transaction])
def read_transactions(
    db: Session = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
) -> Any:
    """Retrieve transactions."""
    transactions = crud.transaction.get_multi(db, skip=skip, limit=limit)
    return transactions

@router.post("/", response_model=schemas.Transaction)
def create_transaction(
    *,
    db: Session = Depends(deps.get_db),
    transaction_in: schemas.TransactionCreate,
) -> Any:
    """Create new transaction."""
    account = crud.account.get(db=db, id=transaction_in.account_id)
    if not account:
        raise HTTPException(status_code=404, detail="Account not found")

    if transaction_in.type == "expense":
        new_balance = account.balance - transaction_in.amount
    else:
        new_balance = account.balance + transaction_in.amount

    crud.account.update(db=db, db_obj=account, obj_in={"balance": new_balance})

    transaction = crud.transaction.create(db=db, obj_in=transaction_in)
    return transaction
