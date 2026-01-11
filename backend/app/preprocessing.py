import cv2
import numpy as np

IMG_SIZE = (224, 224)

def preprocess_xray(image_bytes):
    img = cv2.imdecode(
        np.frombuffer(image_bytes, np.uint8),
        cv2.IMREAD_GRAYSCALE
    )

    if img is None:
        raise ValueError("Invalid image")

    img = cv2.resize(img, IMG_SIZE)
    img = img.astype("float32") / 255.0
    img = np.expand_dims(img, axis=-1)   # (224,224,1)
    img = np.expand_dims(img, axis=0)    # (1,224,224,1)

    return img
