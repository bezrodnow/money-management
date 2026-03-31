from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import crud, schemas
from app.api import deps
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[schemas.Goal])
def read_goals(
    db: Session = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
) -> Any:
    """Retrieve goals."""
    goals = crud.goal.get_multi(db, skip=skip, limit=limit)
    return goals

@router.post("/", response_model=schemas.Goal)
def create_goal(
    *,
    db: Session = Depends(deps.get_db),
    goal_in: schemas.GoalCreate,
) -> Any:
    """Create new goal."""
    user = db.get(User, 1)
    if not user:
        user = User(id=1, email="admin@example.com", hashed_password="dummy")
        db.add(user)
        db.commit()

    goal = crud.goal.create_with_owner(db=db, obj_in=goal_in, user_id=1)
    return goal

@router.delete("/{id}", response_model=schemas.Goal)
def delete_goal(
    *,
    db: Session = Depends(deps.get_db),
    id: int,
) -> Any:
    """Delete a goal."""
    goal = crud.goal.get(db=db, id=id)
    if not goal:
        raise HTTPException(status_code=404, detail="Goal not found")
    goal = crud.goal.remove(db=db, id=id)
    return goal
