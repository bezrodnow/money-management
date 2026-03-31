from typing import List
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.crud.base import CRUDBase
from app.models.recurring_transaction import RecurringTransaction
from app.schemas.recurring_transaction import RecurringTransactionCreate, RecurringTransactionUpdate

class CRUDRecurringTransaction(CRUDBase[RecurringTransaction, RecurringTransactionCreate, RecurringTransactionUpdate]):
    def create_with_owner(
        self, db: Session, *, obj_in: RecurringTransactionCreate, user_id: int
    ) -> RecurringTransaction:
        obj_in_data = obj_in.model_dump()
        db_obj = self.model(**obj_in_data, user_id=user_id)
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj
    
    def get_multi_by_owner(
        self, db: Session, *, user_id: int, skip: int = 0, limit: int = 100
    ) -> List[RecurringTransaction]:
        stmt = select(self.model).filter(self.model.user_id == user_id).offset(skip).limit(limit)
        return list(db.execute(stmt).scalars().all())

recurring_transaction = CRUDRecurringTransaction(RecurringTransaction)
