# Crop Detective — Live AI Training Lab

A hands-on AI project for Classes 5–9 that teaches a computer to distinguish healthy-looking leaves from spotted or sick-looking leaves using real pictures.

## Purpose

Learn supervised machine learning through a farming example: collect pictures, label them, train a model, test new examples and improve it.

## Files

- [index.html](index.html): complete single-page camera, training and live prediction lab.
- [AGENTS.md](AGENTS.md): maintenance and verification instructions for coding agents.

## Run the project

Open index.html in Chrome or Edge and allow camera access. No installation, Python, API keys or internet connection is required for the lab itself. If the browser blocks camera access from a local file, run `python -m http.server 8000` in this folder and open http://localhost:8000, or use an HTTPS host. Image upload works without a webcam.

## Classroom activity (15–25 minutes)

| Step | What to do | Analogy |
|---|---|---|
| 1 | Enable the camera and place one leaf inside the marked area. | Take a picture for a school album. |
| 2 | Capture or upload 15–30 healthy-looking photos and 15–30 spotted/sick-looking photos. | Sort pictures into two labelled folders. |
| 3 | Click Train AI model. | Practise with labelled flashcards. |
| 4 | Start live detection or upload a new test picture. | Take an exam with unfamiliar questions. |
| 5 | Correct wrong examples, add varied pictures and retrain. | Learn from mistakes. |

Use real leaves, uploaded photos, or leaf photographs displayed on a phone in front of the camera. At least 5 photos per group are needed; the maximum is 100 per group. Use comparable backgrounds and lighting, different leaves and varied angles. Keep genuinely new examples for testing.

## How it works

The browser crops and resizes the image region to 96 × 96 pixels, extracts 70 numerical features describing colour and texture, standardizes the features and trains a binary logistic-regression classifier with class-balanced gradient descent (220 iterations). Predictions are computed from the learned weights. Scores below 65% for the best class are marked uncertain. Dataset changes invalidate the trained model, so retraining is required.

The model learns visual patterns from the supplied examples; it does not diagnose plant diseases or identify their causes. Scores are not guaranteed probabilities of correctness. The lab does not report independent validation accuracy; test with fresh examples instead.

## Privacy and limitations

Camera frames, pictures and training stay in the browser. Do not capture faces or private information. The page has no persistent dataset storage; collect examples again after reloading. This is a classroom demonstration, not an agricultural diagnostic or treatment tool.

## Learning outcome

Students can explain labels, datasets, training, prediction and why diverse examples improve testing.
