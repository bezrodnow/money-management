from datetime import date
from sqlalchemy import Integer, String, Float, ForeignKey, Date
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base_class import Base

class Goal(Base):
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("user.id"))
    name: Mapped[str] = mapped_column(String)
    target_amount: Mapped[float] = mapped_column(Float)
    current_amount: Mapped[float] = mapped_column(Float, default=0.0)
    target_date: Mapped[date] = mapped_column(Date)
