
from io import BytesIO

from fastapi import APIRouter, File, HTTPException, UploadFile
from PIL import Image, UnidentifiedImageError

from app.services.emotion_service import predict_emotion


router = APIRouter(prefix="/emotions", tags=["Emotions"])


@router.post("/predict")
async def predict_emotion_from_image(
    file: UploadFile = File(...),
):
    """Predict emotion from an uploaded image."""

    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload an image file.",
        )

    image_bytes = await file.read()

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty.",
        )

    try:
        image = Image.open(BytesIO(image_bytes))
        image.load()
    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Invalid or unsupported image file.",
        )

    try:
        result = predict_emotion(image)
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Emotion prediction failed.",
        )

    return result
