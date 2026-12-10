# AGENTS.md — Crop Detective

## Scope

Maintain this standalone farming AI project for Grades 5–9. Read ../../AGENTS.md for repository-wide rules. Preserve the original single-page green interface, large webcam preview and collect → label → train → test workflow. This is a specifically requested standalone project archive, not a new published curriculum lesson.

## Architecture

- index.html contains all HTML, CSS and JavaScript; no runtime dependencies or build step.
- Camera uses getUserMedia; file uploads are the camera-free alternative.
- Two classes: Healthy-looking leaf and Spotted / sick-looking leaf.
- Crop to 96 × 96 pixels and extract 70 colour/texture features.
- Standardized features and class-balanced binary logistic regression with 220 gradient-descent iterations produce live model scores. Flag uncertainty when the maximum score is below 65%.
- Dataset mutations invalidate the model. Keep the minimum of five and maximum of 100 images per class unless explicitly changing the design.
- Images and trained parameters are held in browser memory. No persistent saving or network transmission.

## Maintenance

Keep explanations concise, student-facing and age-appropriate. Preserve large camera view, capture and upload, thumbnail deletion, actual training, live start/stop, test-photo mode, fullscreen, reset and accessible responsive layout. Never fake predictions, accuracy or learning. Distinguish visual classification from actual disease diagnosis; do not recommend treatment based on model output.

Require explicit webcam permission and stop media tracks when finished. Never transmit or commit student images or datasets. Keep the page self-contained. Preserve other project folders, curriculum, root configuration and deployment settings.

## Verification checklist

1. Open index.html in Chrome/Edge on localhost or HTTPS; test camera allowed, denied and unavailable.
2. Capture and upload examples of both classes; check thumbnail removal and minimum/maximum limits.
3. Train on different examples and test with new photos and live webcam. Check uncertainty and scores.
4. Confirm that changing examples invalidates predictions until retraining; test start/stop, reset and fullscreen.
5. Check responsive layout, keyboard controls and browser console. Run repository lint, test and build when a checkout is available.
6. Report actual tests and limitations; never claim physical camera or real-world disease accuracy without evidence.

Do not publish or modify unrelated projects without explicit instructions.
