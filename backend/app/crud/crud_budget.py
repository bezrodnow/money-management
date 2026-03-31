from typing import List
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.crud.base import CRUDBase
from app.models.budget import Budget
from app.schemas.budget import BudgetCreate, BudgetUpdate

class CRUDBudget(CRUDBase[Budget, BudgetCreate, BudgetUpdate]):
    def create_with_owner(
        self, db: Session, *, obj_in: BudgetCreate, user_id: int
    ) -> Budget:
        obj_in_data = obj_in.model_dump()
        db_obj = self.model(**obj_in_data, user_id=user_id)
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj
    
    def get_multi_by_owner(
        self, db: Session, *, user_id: int, skip: int = 0, limit: int = 100
    ) -> List[Budget]:
        stmt = select(self.model).filter(self.model.user_id == user_id).offset(skip).limit(limit)
        return list(db.execute(stmt).scalars().all())

budget = CRUDBudget(Budget)
