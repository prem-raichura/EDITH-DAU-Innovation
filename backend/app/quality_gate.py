import cv2
import numpy as np

def image_quality_check(img_tensor):
    img = img_tensor[0, :, :, 0]

    img_uint8 = (img * 255).astype(np.uint8)
    blur_score = cv2.Laplacian(img_uint8, cv2.CV_64F).var()
    mean_intensity = img_uint8.mean() / 255.0

    quality = "GOOD"
    warnings = []

    if blur_score < 50:
        quality = "POOR"
        warnings.append("Image is blurry")

    if mean_intensity < 0.2 or mean_intensity > 0.85:
        quality = "POOR"
        warnings.append("Poor exposure")

    return {
        "quality": quality,
        "blur_score": round(float(blur_score), 2),
        "mean_intensity": round(float(mean_intensity), 2),
        "warnings": warnings
    }
