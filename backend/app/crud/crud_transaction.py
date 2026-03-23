from typing import List
from sqlalchemy.orm import Session
from app.crud.base import CRUDBase
from app.models.transaction import Transaction
from app.schemas.transaction import TransactionCreate, TransactionUpdate

class CRUDTransaction(CRUDBase[Transaction, TransactionCreate, TransactionUpdate]):
    def get_by_account(self, db: Session, *, account_id: int, skip: int = 0, limit: int = 100) -> List[Transaction]:
        return db.query(self.model).filter(Transaction.account_id == account_id).offset(skip).limit(limit).all()

transaction = CRUDTransaction(Transaction)
