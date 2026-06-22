from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select, func, extract
from sqlalchemy.ext.asyncio import AsyncSession
from pydantic import BaseModel
from datetime import datetime, timezone
from backend.database import get_db
from backend.models.user import User
from backend.models.usage import UsageLog
from backend.routers.auth import get_admin_user, UserResponse

router = APIRouter(prefix="/admin", tags=["admin"])


class UserAdminView(UserResponse):
    subscription_end: datetime | None
    created_at: datetime


@router.get("/users", response_model=list[UserAdminView])
async def list_users(
    _: User = Depends(get_admin_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(User).order_by(User.created_at.desc()))
    return result.scalars().all()


@router.patch("/users/{user_id}/activate")
async def toggle_activate(
    user_id: int,
    active: bool,
    _: User = Depends(get_admin_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user.is_active = active
    await db.commit()
    return {"ok": True, "user_id": user_id, "is_active": active}


@router.get("/stats")
async def global_stats(
    _: User = Depends(get_admin_user),
    db: AsyncSession = Depends(get_db),
):
    total_users = await db.scalar(select(func.count()).select_from(User))
    active_users = await db.scalar(select(func.count()).select_from(User).where(User.is_active))

    now = datetime.now(timezone.utc)
    _month_filter = (
        extract("year", UsageLog.timestamp) == now.year,
        extract("month", UsageLog.timestamp) == now.month,
    )
    tokens_this_month = await db.scalar(
        select(func.sum(UsageLog.tokens_input + UsageLog.tokens_output))
        .where(*_month_filter)
    )

    requests_by_mode = await db.execute(
        select(UsageLog.mode, func.count().label("count"))
        .where(*_month_filter)
        .group_by(UsageLog.mode)
    )

    return {
        "total_users": total_users or 0,
        "active_users": active_users or 0,
        "tokens_this_month": tokens_this_month or 0,
        "requests_this_month": {row.mode: row.count for row in requests_by_mode},
    }
