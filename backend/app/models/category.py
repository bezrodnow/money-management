from sqlalchemy import Column, Integer, String, ForeignKey
from app.db.base_class import Base

class Category(Base):
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    name = Column(String, nullable=False)
    type = Column(String, nullable=False) # 'income' or 'expense'
