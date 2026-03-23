from typing import List
from app.crud.base import CRUDBase
from app.models.account import Account
from app.schemas.account import AccountCreate, AccountUpdate

from sqlalchemy.orm import Session

class CRUDAccount(CRUDBase[Account, AccountCreate, AccountUpdate]):
    def get_multi(self, db: Session, *, skip: int = 0, limit: int = 100) -> List[Account]:
        return db.query(self.model).filter(self.model.is_active == True).offset(skip).limit(limit).all()
        
    def create_with_owner(
        self, db: Session, *, obj_in: AccountCreate, user_id: int
    ) -> Account:
        obj_in_data = obj_in.model_dump()
        db_obj = self.model(**obj_in_data, user_id=user_id)
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

account = CRUDAccount(Account)
