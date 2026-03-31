from datetime import date
from sqlalchemy import Integer, String, Float, ForeignKey, Date
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base_class import Base

class Budget(Base):
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("user.id"))
    category_id: Mapped[int] = mapped_column(Integer, ForeignKey("category.id"))
    amount: Mapped[float] = mapped_column(Float)
    period: Mapped[str] = mapped_column(String) # 'monthly', 'weekly', etc.
    start_date: Mapped[date] = mapped_column(Date)
    end_date: Mapped[date] = mapped_column(Date)
