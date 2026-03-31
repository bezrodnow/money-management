from typing import Optional
from datetime import date
from pydantic import BaseModel, ConfigDict

class BudgetBase(BaseModel):
    amount: Optional[float] = None
    period: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None

class BudgetCreate(BudgetBase):
    category_id: int
    amount: float
    period: str
    start_date: date
    end_date: date

class BudgetUpdate(BudgetBase):
    pass

class BudgetInDBBase(BudgetBase):
    id: int
    user_id: int
    category_id: int
    amount: float
    period: str
    start_date: date
    end_date: date

    model_config = ConfigDict(from_attributes=True)

class Budget(BudgetInDBBase):
    pass
