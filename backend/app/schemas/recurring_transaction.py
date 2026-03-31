from typing import Optional
from datetime import date
from pydantic import BaseModel, ConfigDict

class RecurringTransactionBase(BaseModel):
    category_id: Optional[int] = None
    amount: Optional[float] = None
    type: Optional[str] = None
    frequency: Optional[str] = None
    next_date: Optional[date] = None
    description: Optional[str] = None

class RecurringTransactionCreate(RecurringTransactionBase):
    account_id: int
    amount: float
    type: str
    frequency: str
    next_date: date

class RecurringTransactionUpdate(RecurringTransactionBase):
    pass

class RecurringTransactionInDBBase(RecurringTransactionBase):
    id: int
    user_id: int
    account_id: int
    amount: float
    type: str
    frequency: str
    next_date: date

    model_config = ConfigDict(from_attributes=True)

class RecurringTransaction(RecurringTransactionInDBBase):
    pass
