
from pathlib import Path

import numpy as np
import tensorflow as tf
from PIL import Image


# Existing trained model file
MODEL_PATH = (
    Path(__file__).resolve().parents[1]
    / "ml_models"
    / "emotion_67_model.h5"
)

# Keep the same order used during model training
EMOTION_LABELS = [
    "Angry",
    "Happy",
    "Neutral",
    "Sad",
    "Surprise",
]

# Load the trained model only once
emotion_model = tf.keras.models.load_model(
    MODEL_PATH,
    compile=False,
)


def predict_emotion(image: Image.Image) -> dict:
    """Predict the emotion from a PIL image."""

    # Convert image to RGB
    image = image.convert("RGB")

    # Resize to the model's expected input dimensions
    image = image.resize((224, 224))

    # Convert image to a NumPy array
    image_array = np.asarray(image, dtype=np.float32)

    # Match the training rescale=1./255 preprocessing
    image_array = image_array / 255.0

    # Add the batch dimension: (224, 224, 3) -> (1, 224, 224, 3)
    image_array = np.expand_dims(image_array, axis=0)

    # Predict emotion scores
    predictions = emotion_model.predict(image_array, verbose=0)[0]

    # Find the emotion with the highest score
    predicted_index = int(np.argmax(predictions))
    emotion = EMOTION_LABELS[predicted_index]
    confidence = float(predictions[predicted_index])

    return {
        "emotion": emotion,
        "confidence": round(confidence, 4),
        "scores": {
            label: round(float(score), 4)
            for label, score in zip(EMOTION_LABELS, predictions)
        },
    }
