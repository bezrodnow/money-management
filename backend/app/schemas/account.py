from typing import Optional
from pydantic import BaseModel, ConfigDict

class AccountBase(BaseModel):
    name: Optional[str] = None
    type: Optional[str] = None
    balance: Optional[float] = 0.0
    currency: Optional[str] = "USD"
    is_active: Optional[bool] = True

class AccountCreate(AccountBase):
    name: str
    type: str

class AccountUpdate(AccountBase):
    pass

class Account(AccountBase):
    id: int
    user_id: int

    model_config = ConfigDict(from_attributes=True)
