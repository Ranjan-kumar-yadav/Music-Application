from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_user
from app.core.database import get_db
from app.schemas.song import SongResponse
from app.services.recommendation_service import (
    get_personalized_recommendations,
)
from app.services.user_service import get_user_by_id


router = APIRouter(
    prefix="/recommendations",
    tags=["Recommendations"],
)


@router.get(
    "",
    response_model=list[SongResponse],
)
def list_recommendations(
    current_user: Annotated[
        dict,
        Depends(get_current_user),
    ],
    db: Annotated[
        Session,
        Depends(get_db),
    ],
    limit: Annotated[
        int,
        Query(ge=1, le=50),
    ] = 10,
):
    user_id = UUID(current_user["sub"])

    user = get_user_by_id(
        db=db,
        user_id=user_id,
    )

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User profile not found",
        )

    return get_personalized_recommendations(
        db=db,
        user_id=user_id,
        limit=limit,
    )