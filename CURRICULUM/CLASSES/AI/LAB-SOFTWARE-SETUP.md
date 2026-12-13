# ATL Lab Software & Teaching Setup (Classes 5–9)

## Visual Map: Grade → Tool → How You Teach

```mermaid
flowchart LR
    C5["Class 5–6<br/>Discover & Tinker"] --> T1["HTML Labs + Teachable Machine<br/>(Offline Browser + Webcam)"]
    T1 --> M1["Projector Demo → Pair Play"]

    C7["Class 7<br/>Experiment"] --> T2["VS Code + Jupyter (.ipynb)<br/>(pandas, matplotlib, scikit-learn)"]
    T2 --> M2["Run Cell → Change Input → Plot"]

    C8["Class 8–9<br/>Build & Audit"] --> T3["VS Code (.py) + Google Colab<br/>(YOLO Nano, PyTorch, Hugging Face)"]
    T3 --> M3["Build App → Break-Test → Fix"]
```

---

## Quick Grade-by-Grade Reference

| Grade | Tool Stack | What Students Do |
|---|---|---|
| **Class 5** | **HTML Page** + **Teachable Machine** | Play visual demos on projector, test webcam/button AI |
| **Class 6** | **HTML Page** + **Starter Jupyter** | Edit `if/else`, loops & sound/image models |
| **Class 7** | **VS Code + Jupyter** | Run cell-by-cell Python, `CSV` tables, charts & predictors |
| **Class 8** | **VS Code** + **Colab** *(optional)* | Multi-file `.py` apps, `JSON`, `YOLO Nano` object spotter |
| **Class 9** | **VS Code** + **Google Colab** | Full AI pipelines, pre-trained Vision/NLP & safety audits |

---

## One-Time Laptop Setup (Before Term Starts)
1. **Install Python 3.10+** *(check "Add Python to PATH")* + **VS Code** (`Python` & `Jupyter` extensions).
2. **Pre-install packages once** *(never during a 35-min class)*:
   ```bash
   pip install jupyter numpy pandas matplotlib scikit-learn opencv-python mediapipe textblob ultralytics
   ```
3. **Keep HTML labs local** so Class 5–6 demos run **100% offline**.

---

## 35-Minute Class Flow
**0–10 min (Projector):** Show working demo → break it on purpose → ask *why*.  
**10–25 min (Laptops):** Pairs tweak data/code.  
**25–35 min (Share):** Show result + explain 1 AI mistake.
