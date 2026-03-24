from typing import Optional
from pydantic import BaseModel, ConfigDict

class CategoryBase(BaseModel):
    name: Optional[str] = None
    type: Optional[str] = None

class CategoryCreate(CategoryBase):
    name: str
    type: str

class CategoryUpdate(CategoryBase):
    pass

class Category(CategoryBase):
    id: int
    user_id: int

    model_config = ConfigDict(from_attributes=True)
