from typing import Optional
from pydantic import BaseModel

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

    class Config:
        from_attributes = True
