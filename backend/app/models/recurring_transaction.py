from datetime import date
from sqlalchemy import Integer, String, Float, ForeignKey, Date
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base_class import Base
from typing import Optional

class RecurringTransaction(Base):
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("user.id"))
    account_id: Mapped[int] = mapped_column(Integer, ForeignKey("account.id"))
    category_id: Mapped[Optional[int]] = mapped_column(Integer, ForeignKey("category.id"))
    amount: Mapped[float] = mapped_column(Float)
    type: Mapped[str] = mapped_column(String)  # 'income', 'expense', or 'transfer'
    frequency: Mapped[str] = mapped_column(String)  # 'daily', 'weekly', 'monthly', 'yearly'
    next_date: Mapped[date] = mapped_column(Date)
    description: Mapped[Optional[str]] = mapped_column(String)
