CLASS_NAMES = ["NORMAL", "PNEUMONIA"]

class PneumoniaExpert:
    def __init__(self, model):
        self.model = model

    def predict(self, img):
        probs = self.model.predict(img)[0]
        pneumonia_prob = float(probs[1])

        confidence = abs(pneumonia_prob - 0.5) * 2

        if pneumonia_prob > 0.8:
            triage = "URGENT"
        elif pneumonia_prob > 0.5:
            triage = "REVIEW"
        else:
            triage = "ROUTINE"

        return {
            "disease": "Pneumonia",
            "prediction": CLASS_NAMES[int(pneumonia_prob >= 0.5)],
            "pneumonia_probability": pneumonia_prob,
            "confidence": round(confidence, 3),
            "triage": triage
        }
