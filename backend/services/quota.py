from datetime import datetime, timezone, timedelta
from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession
from backend.models.quota import MonthlyQuota
from backend.config import settings

_MODE_FIELDS = {
    "chat": ("requests_chat", "max_requests_chat"),
    "code": ("requests_code", "max_requests_code"),
}


async def get_or_create_quota(db: AsyncSession, user_id: int, year: int, month: int) -> MonthlyQuota:
    result = await db.execute(
        select(MonthlyQuota).where(
            MonthlyQuota.user_id == user_id,
            MonthlyQuota.year == year,
            MonthlyQuota.month == month,
        )
    )
    quota = result.scalar_one_or_none()
    if quota is None:
        quota = MonthlyQuota(user_id=user_id, year=year, month=month)
        db.add(quota)
        await db.flush()
    return quota


async def check_and_increment(db: AsyncSession, user_id: int, mode: str) -> bool:
    if mode not in _MODE_FIELDS:
        raise ValueError(f"Unknown mode: {mode!r}. Expected one of {list(_MODE_FIELDS)}")

    now = datetime.now(timezone.utc)
    # Ensure the row exists before the atomic UPDATE
    await get_or_create_quota(db, user_id, now.year, now.month)
    await db.flush()

    field_name, max_attr = _MODE_FIELDS[mode]
    col = getattr(MonthlyQuota, field_name)
    max_limit: int = getattr(settings, max_attr)

    result = await db.execute(
        update(MonthlyQuota)
        .where(
            MonthlyQuota.user_id == user_id,
            MonthlyQuota.year == now.year,
            MonthlyQuota.month == now.month,
            col < max_limit,
        )
        .values(**{field_name: col + 1})
    )
    return result.rowcount > 0


async def get_quota_status(db: AsyncSession, user_id: int) -> dict:
    now = datetime.now(timezone.utc)
    quota = await get_or_create_quota(db, user_id, now.year, now.month)
    await db.commit()
    return {
        "chat": {
            "used": quota.requests_chat,
            "max": settings.max_requests_chat,
            "remaining": max(0, settings.max_requests_chat - quota.requests_chat),
        },
        "code": {
            "used": quota.requests_code,
            "max": settings.max_requests_code,
            "remaining": max(0, settings.max_requests_code - quota.requests_code),
        },
        # BUG#4 fix — naive string arithmetic broke in December (month 13, same year)
        "reset_date": (now.replace(day=1) + timedelta(days=32)).replace(day=1).strftime("%Y-%m-%d"),
    }
