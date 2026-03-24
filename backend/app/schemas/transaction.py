from typing import Optional
from pydantic import BaseModel, ConfigDict
from datetime import datetime

class TransactionBase(BaseModel):
    amount: Optional[float] = None
    description: Optional[str] = None
    type: Optional[str] = None
    date: Optional[datetime] = None

class TransactionCreate(TransactionBase):
    account_id: int
    category_id: Optional[int] = None
    amount: float
    type: str

class TransactionUpdate(TransactionBase):
    pass

class Transaction(TransactionBase):
    id: int
    account_id: int
    category_id: Optional[int]
    amount: float
    date: datetime
    description: Optional[str]
    type: str

    model_config = ConfigDict(from_attributes=True)
