from typing import Optional
from datetime import date
from pydantic import BaseModel, ConfigDict

class GoalBase(BaseModel):
    name: Optional[str] = None
    target_amount: Optional[float] = None
    current_amount: Optional[float] = 0.0
    target_date: Optional[date] = None

class GoalCreate(GoalBase):
    name: str
    target_amount: float
    target_date: date

class GoalUpdate(GoalBase):
    pass

class GoalInDBBase(GoalBase):
    id: int
    user_id: int
    name: str
    target_amount: float
    current_amount: float
    target_date: date

    model_config = ConfigDict(from_attributes=True)

class Goal(GoalInDBBase):
    pass
