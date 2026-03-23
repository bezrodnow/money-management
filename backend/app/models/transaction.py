from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.sql import func
from app.db.base_class import Base

class Transaction(Base):
    id = Column(Integer, primary_key=True, index=True)
    account_id = Column(Integer, ForeignKey("account.id"), nullable=False)
    category_id = Column(Integer, ForeignKey("category.id"), nullable=True)
    amount = Column(Float, nullable=False)
    date = Column(DateTime(timezone=True), default=func.now(), nullable=False)
    description = Column(String)
    type = Column(String, nullable=False) # 'income', 'expense', or 'transfer'
