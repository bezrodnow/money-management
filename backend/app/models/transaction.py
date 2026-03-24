from typing import Optional
from datetime import datetime
from sqlalchemy import Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.sql import func
from app.db.base_class import Base

class Transaction(Base):
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    account_id: Mapped[int] = mapped_column(Integer, ForeignKey("account.id"))
    category_id: Mapped[Optional[int]] = mapped_column(Integer, ForeignKey("category.id"))
    amount: Mapped[float] = mapped_column(Float)
    date: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=func.now())
    description: Mapped[Optional[str]] = mapped_column(String)
    type: Mapped[str] = mapped_column(String) # 'income', 'expense', or 'transfer'
