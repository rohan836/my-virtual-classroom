# AGENTS.md — Classroom Object Detective

## Scope

Maintain this standalone classroom AI project for Grades 5–9. Preserve the original single-page, green classroom interface, large camera preview and direct label → capture → train → test workflow unless explicitly requested otherwise. Read ../../AGENTS.md for repository-wide rules; this folder is a specifically requested standalone project archive, not a new published curriculum lesson.

## Architecture

- index.html contains all markup, CSS and JavaScript; no build step or external runtime dependencies.
- Camera uses getUserMedia; image uploads provide a camera-free alternative.
- The image region is sampled at 64 × 64 and converted to 216 features (colour histograms, local colour/brightness statistics and edge orientations).
- Training uses a normalized multiclass softmax classifier with gradient descent, class-balanced training weights and a per-class held-out split.
- Dataset mutations invalidate trained parameters; prediction scores and uncertainty must come from the trained model.
- Project JSON version 1 stores labels, thumbnails, features and optional trained parameters. Preserve compatibility or document a migration.

## Maintenance rules

Keep wording short, age-appropriate, and student-facing. Preserve accessibility, responsive layout, local/offline operation, custom labels, single/burst capture, uploads, progress, feedback and save/open/reset. Never add fake learning, fake accuracy or hard-coded predictions. Explain that one-region image classification is not object localization, and that held-out accuracy may overestimate performance on independent images.

Require explicit webcam permission; stop media tracks when finished. Do not transmit, track or commit photos, student details or exported datasets. Validate imported files and keep training bounded. Avoid changing root configuration, curriculum, existing lessons, deployment or unrelated files.

## Verification checklist

1. Open index.html in Chrome/Edge on localhost or HTTPS; check camera permission allowed, denied and unavailable paths.
2. Add/rename/remove classes and capture individual/burst photos; upload images and remove incorrect samples.
3. Check minimum class/photo requirements and training progress. Train on distinct examples and verify predictions on new samples.
4. Verify live start/stop, uncertainty, feedback, dataset invalidation, retraining, reset and save/reopen; test invalid project JSON.
5. Check desktop/projector and mobile layouts, keyboard access and browser console. Run repository lint, tests and build when a checkout is available.
6. Report actual checks, failures and untested hardware. Never claim physical webcam verification without testing it.

Do not modify other project folders or publish this project without explicit instructions.
