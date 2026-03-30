from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
import numpy as np
import cv2
from PIL import Image
import io
from collections import Counter, defaultdict

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = YOLO("yolov8s.pt")


@app.get("/")
def root():
    return {"message": "YOLO Detection API Running"}


@app.post("/detect")
async def detect(file: UploadFile = File(...)):

    contents = await file.read()
    image = Image.open(io.BytesIO(contents))

    img = np.array(image)

    results = model(img, classes=[39,41,42,45])

    result = results[0]

    names = model.names

    labels = []
    confidences = []

    if result.boxes is not None:

        for cls, conf in zip(result.boxes.cls, result.boxes.conf):

            label = names[int(cls)]
            confidence = float(conf)

            labels.append(label)
            confidences.append((label, confidence))

    counts = Counter(labels)

    confidence_dict = defaultdict(list)

    for label, conf in confidences:
        confidence_dict[label].append(conf)

    avg_confidence = {
        label: round(sum(vals) / len(vals), 3)
        for label, vals in confidence_dict.items()
    }

    return {
        "objects_detected": len(labels),
        "counts": dict(counts),
        "confidences": avg_confidence
    }