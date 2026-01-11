import cv2
import numpy as np

class TBExpert:
    def __init__(self, model):
        self.model = model
        self.labels = ["None", "Active TB", "Latent TB"] 

    def preprocess(self, image_bytes):
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if img is None:
            raise ValueError("Invalid image")
            
        img = cv2.resize(img, (224, 224))
        img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB) 
        img = img.astype("float32") / 255.0
        img = np.expand_dims(img, axis=0) # (1, 224, 224, 3)
        return img

    def predict(self, image_bytes):
        input_tensor = self.preprocess(image_bytes)
        probs = self.model.predict(input_tensor)[0]         
        p_none = float(probs[0])
        p_active = float(probs[1])
        p_latent = float(probs[2])
        tb_prob = p_active + p_latent

        class_idx = np.argmax(probs)
        predicted_class = self.labels[class_idx]
        
        triage = "ROUTINE"
        if p_active > 0.5:
            triage = "URGENT"
        elif p_latent > 0.5:
            triage = "REVIEW"

        return {
            "disease": "Tuberculosis",
            "result_verbose": predicted_class,
            "tb_probability": tb_prob,
            "class_probabilities": {
                "none": p_none,
                "active_tb": p_active,
                "latent_tb": p_latent
            },
            "triage": triage
        }
