from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from .preprocessing import preprocess_xray
from .quality_gate import image_quality_check
from .model_loader import load_model
from .pneumonia_expert import PneumoniaExpert
from .tb_expert import TBExpert
from .gradcam import generate_gradcam
from .moe_router import route_expert
from .moe_router import route_expert
import numpy as np
import base64
import cv2

app = FastAPI(title="EDITH - Medical Imaging AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

pneumonia_model = load_model(
    "backend/models/pneumonia_model_dense121.keras"
)
tb_model = load_model("backend/models/densenet_tb_model.h5")

pneumonia_expert = PneumoniaExpert(pneumonia_model)
tb_expert = TBExpert(tb_model)

@app.post("/predict")
async def predict(file: UploadFile = File(...), expert: str = None):
    img_bytes = await file.read()

    img = preprocess_xray(img_bytes)

    quality = image_quality_check(img)

    expert_name = expert if expert else route_expert(quality)

    if expert_name.lower() in ["tb", "tuberculosis"]:

        result = tb_expert.predict(img_bytes)
        expert_name = "TB Expert" 
    else:

        result = pneumonia_expert.predict(img)
        expert_name = "Pneumonia Expert"

        if "pneumonia_probability" in result:
             result["normal_probability"] = 1.0 - result["pneumonia_probability"]

    return {
        "quality_check": quality,
        "expert_used": expert_name,
        "result": result
    }

@app.post("/explain/pneumonia")
async def explain_pneumonia(file: UploadFile = File(...)):
    img_bytes = await file.read()

    img_np = np.frombuffer(img_bytes, np.uint8)
    original_img = cv2.imdecode(img_np, cv2.IMREAD_COLOR)
    original_img = cv2.cvtColor(original_img, cv2.COLOR_BGR2RGB)

    orig_h, orig_w = original_img.shape[:2]

    img = preprocess_xray(img_bytes)

    heatmap = generate_gradcam(
        pneumonia_model,
        img,
        last_conv_layer_name="conv5_block16_concat",
        class_index=1
    )

    heatmap = cv2.resize(heatmap, (orig_w, orig_h))

    heatmap_uint8 = np.uint8(255 * heatmap)
    heatmap_color = cv2.applyColorMap(
        heatmap_uint8,
        cv2.COLORMAP_JET
    )

    _, buffer = cv2.imencode(".png", heatmap_color)
    encoded = base64.b64encode(buffer).decode("utf-8")

    return {
        "gradcam": encoded,
        "width": orig_w,
        "height": orig_h,
        "note": "Overlay client-side for contour visualization"
    }
