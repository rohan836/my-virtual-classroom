# ATL Lab Software & Tooling Setup (Classes 5–9)

> **Goal:** Zero wasted setup time during 30–35 minute AI periods on school laptops and a projector.

## 1. Software by Grade Level

| Grade | Primary Tools | What Runs Where | Why This Fits the Age |
|---|---|---|---|
| **Class 5** *(Discover)* | **Interactive HTML pages** + **Teachable Machine** + **starter Jupyter** | Browser (offline HTML / `file://`) + pre-opened notebooks | Zero installation friction; instant visual feedback on projector & paired laptops. |
| **Class 6** *(Tinker)* | **Interactive HTML pages** + **Teachable Machine** + **Jupyter** | Browser + pre-opened `.ipynb` notebooks | Students focus on `if/else`, loops, dictionaries, and sound/image datasets without terminal setup. |
| **Class 7** *(Experiment)* | **VS Code + Jupyter extension** | Local `.ipynb` notebooks + sample `CSV` files | One-cell-at-a-time execution with inline `pandas` tables, `matplotlib` charts, and `scikit-learn` outputs. |
| **Class 8** *(Build)* | **VS Code** + **Google Colab** *(optional)* | Local multi-file `.py` + `JSON` scripts + Colab for `PyTorch` | Students build modular apps (classes, objects, `YOLO Nano` webcam) and use Colab when local GPUs are slow. |
| **Class 9** *(Engineer & Audit)* | **VS Code** + **Google Colab** | Local Python packages + Colab GPU for Vision/NLP (`PyTorch`, `Hugging Face`) | Cloud GPUs handle heavier models smoothly while students focus on pipelines, evaluation, and safety audits. |

---

## 2. One-Time Laptop Setup (Done Before the Term Starts)

Install these **once** on the lab laptops so students never run `pip install` during a 35-minute class:

1. **Python (3.10+)** — check **"Add Python to PATH"** during installation.
2. **VS Code** with two extensions:
   - `Python` (Microsoft)
   - `Jupyter` (Microsoft)
3. **Pre-installed Python packages** (run once in a terminal):
   ```bash
   pip install jupyter numpy pandas matplotlib scikit-learn opencv-python mediapipe textblob ultralytics
   ```
4. **Pre-cached models & sample data:**
   - Download `yolov8n.pt` (`YOLO Nano`) and sample `CSV` / image folders into the shared lab workspace before Class 8–9 sessions.
   - Keep `CURRICULUM/` and lesson HTML files available locally so browser demos work **100% offline**.

---

## 3. Pre-Class 2-Minute Projector Checklist

Before students enter the lab:
- [ ] Open the day's **HTML demo** or **starter `.ipynb` notebook** on the projector laptop.
- [ ] Test **webcam & room lighting** (if running Teachable Machine, `opencv`, `mediapipe`, or `YOLO`).
- [ ] Have a **known working backup** (or screenshots/sample images) ready in case Wi-Fi drops.

---

## 4. 35-Minute Classroom Teaching Rhythm

1. **0–10 min (Projector):** Run the working demo live, then **break it on purpose** (dark webcam, messy data, missing `if` rule) and ask the class *why* it failed.
2. **10–25 min (Laptops in Pairs):** Students tweak 1–2 parameters, collect 10–15 real examples, or complete the guided code task.
3. **25–35 min (Projector Share):** 2 pairs show their result and explain **one mistake the AI made** and how to fix it.
