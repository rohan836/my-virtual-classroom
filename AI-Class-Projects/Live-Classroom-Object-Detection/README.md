# Live Classroom Object Detection — YOLO11 Nano

## Project objective
Build a simple offline-capable classroom demonstration for Class 8 AI Use Cases. Use the laptop webcam to detect common objects in real time. Display bounding boxes, object names and confidence scores in a separate OpenCV window. No custom training, web interface or dedicated GPU is required.

## Requirements
- Windows laptop, Python 3.11 (64-bit), webcam and VS Code.
- 8 GB RAM recommended; 4 GB RAM may work with reduced resolution and other applications closed.
- Internet for initial package installation and model download.
- Model: Ultralytics YOLO11 Nano (`yolo11n.pt`), pretrained on COCO (80 categories).

## Setup
From this project folder, run in the Windows terminal:

```powershell
py -3.11 -m venv .venv
.venv\Scripts\python.exe -m pip install ultralytics opencv-python
```

Create `classroom_detector.py` using the reference script below. Select the virtual environment in VS Code. The first run downloads the model weights automatically. Keep the weights locally for subsequent offline use.

## Reference script

```python
import cv2
from ultralytics import YOLO

# Load the pretrained model once.
model = YOLO("yolo11n.pt")

# Open the default webcam.
camera = cv2.VideoCapture(0)
camera.set(cv2.CAP_PROP_FRAME_WIDTH, 320)
camera.set(cv2.CAP_PROP_FRAME_HEIGHT, 240)

if not camera.isOpened():
    camera.release()
    raise RuntimeError("Cannot open webcam. Check camera permissions.")

try:
    while True:
        success, frame = camera.read()
        if not success:
            break

        # Run lightweight object detection on the CPU.
        results = model(
            frame, imgsz=320, conf=0.5,
            device="cpu", verbose=False
        )

        # Draw labels, confidence scores and bounding boxes.
        output = results[0].plot()
        cv2.imshow("Live Classroom Object Detection", output)

        if cv2.waitKey(1) & 0xFF == ord("q"):
            break
finally:
    camera.release()
    cv2.destroyAllWindows()
```

## Run

```powershell
.venv\Scripts\python.exe classroom_detector.py
```

A separate camera window opens automatically after model loading and the first successful prediction. Show a bottle, backpack or book to the webcam. Select the window and press Q to exit. The window can be shared on a classroom projector.

## How it works
1. OpenCV captures a camera frame.
2. YOLO performs inference (prediction using a trained model).
3. The model returns object classes, bounding boxes and confidence scores.
4. OpenCV displays the annotated frame.
5. Repeat until the program stops.

## Performance and limitations
- Start with 320 x 240 camera resolution and `imgsz=320` on 4 GB laptops. On 8 GB laptops, try 640 x 480 and `imgsz=416` if performance permits.
- Camera resolution settings are requests; actual resolution depends on the camera.
- CPU speed and available RAM determine frame rate. Smooth real-time operation is not guaranteed, especially on 4 GB systems.
- Supported examples: bottle, backpack, book, chair, cup, laptop and person. Pencils, rulers and erasers are not specific COCO categories.
- Confidence is a model score, not a guarantee of correctness. No camera frames need to be saved or uploaded.

## Acceptance tests
- Install dependencies and load the model successfully.
- Confirm that the webcam window opens and displays live frames.
- Test a bottle, backpack and book individually and together.
- Test different angles, distances and lighting conditions.
- Verify that Q closes the window and releases the camera.
- Restart with internet disconnected after the initial setup.
- Check memory use and responsiveness on the target 4 GB or 8 GB laptop.

Keep the implementation minimal: one Python script and the pretrained model. Do not add training, tracking, a database or a web interface.
