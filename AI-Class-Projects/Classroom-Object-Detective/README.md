# Classroom Object Detective — Live AI Training Lab

A hands-on computer vision project for Classes 5–9. Students teach an AI model to recognize electronics components and other classroom objects from their own photographs.

## Purpose

Understand how supervised machine learning works: labels → examples → training → predictions → improvement. Rather than programming a rule for every object, students collect labelled examples and train a model to distinguish them.

## Files

| File | Purpose |
|---|---|
| [index.html](index.html) | Complete single-page camera, dataset, training and prediction lab. |
| [AGENTS.md](AGENTS.md) | Project scope, architecture, maintenance and testing guidance. |

## Run the project

Open index.html in Chrome or Edge. Allow camera access when prompted. No Python, API keys, installation or internet connection is required for the lab itself.

If webcam access is blocked for a local file, serve this folder from localhost (for example, run `python -m http.server 8000` here, then open http://localhost:8000). An HTTPS host is another option. Photos can also be uploaded without a webcam.

## Classroom activity (20–30 minutes)

| Step | What to do | Analogy |
|---|---|---|
| 1. Label | Create classes such as LED, Resistor, Arduino or Diode. | Name the drawers of a toolbox. |
| 2. Collect | Enable the camera. Show one component inside the marked area. Capture 15–30 varied photos per class, or upload images. | Make a labelled picture book. |
| 3. Train | Click Train AI model and observe the progress, loss and held-out accuracy. | Practise with flashcards. |
| 4. Test | Start live detection or upload a new photo. Compare predictions and record correct or incorrect guesses. | Take an exam with new questions. |
| 5. Improve | Add varied examples, correct wrong labels and retrain. | Learn from mistakes. |
| 6. Save | Save the project JSON and reopen it later if needed. | Keep the picture book and learned answers together. |

At least five photos per class are required, with two to eight classes supported. The lab supports single and five-photo burst capture. Use different angles, lighting and backgrounds; test on genuinely new objects or photos.

## How it works

The browser crops the image to the marked area and extracts 216 numerical features from colours, brightness and edge patterns at a 64 × 64 resolution. It standardizes those features using training data and learns a multiclass softmax classifier through 160 gradient-descent steps. A portion of each class is held out for validation. Live predictions show the best matching class and model scores; uncertain predictions are flagged. Dataset changes invalidate the old model until retraining.

This is real supervised learning, not a fixed-rule demo or a deep neural network. It classifies one image region at a time; it does not locate several objects with bounding boxes. Small datasets, near-duplicate photos and background shortcuts can make validation results misleading. The scores are not guaranteed probabilities of correctness.

## Privacy and safety

Images and training remain in the browser. The saved project JSON includes image thumbnails, numerical features and model parameters: keep it local and avoid collecting faces or private information. Use unpowered components for the activity. Do not upload student data to GitHub.

## Learning outcome

Students can explain what a label, dataset, training, prediction and testing mean, and demonstrate how examples affect a model.
