# Tidal Barrage Technology

A self-contained, animated presentation for an 8–9 minute university English class talk, with a hard autoplay stop at 8:30 (and a 10 minute maximum presentation target). The deck uses plain HTML, CSS, SVG, and vanilla JavaScript; it has no build step or runtime dependencies.

## Run locally

1. Keep `index.html`, `styles.css`, and `app.js` in the same folder.
2. Open `index.html` in a recent desktop browser (Chrome, Edge, Firefox, or Safari).
3. Use the bottom controls or keyboard to present. The Google Fonts import and Wikimedia image links require an internet connection until the image download script has been run; the page falls back to its diagrams if images are offline. See `IMAGE-CREDITS.md` for image sources and licences.

To download the credited photos into `assets/`, verify that the files are JPEGs, and switch the deck to local image paths, run `powershell -ExecutionPolicy Bypass -File .\download-images.ps1` from this folder while internet access is available.

You can also serve the folder with any static web server. For example, from this directory run `python -m http.server 8000`, then open `http://localhost:8000`.

## Presentation controls

- **Right arrow / Space / Page Down:** next slide
- **Left arrow / Page Up:** previous slide
- **N:** open or close speaker notes
- **Escape:** close speaker notes
- **On-screen controls:** previous, next, or jump using the slide dots
- **Notes:** use the Notes button in the header to show the English speaking script. The Sources slide has a short note too.
- **Sources:** on the conclusion slide, use `+ Sources` to include the optional references slide. Use it again to return to the conclusion.
- **Presentation mode:** press the play button to start the 8:30 countdown and auto-advance every 51 seconds per main slide. Press pause to stop. Double-click the play button to enter or exit browser full screen.

The pacing timer is a guide: the speaker notes are written to support an 8–9 minute talk with brief pauses for transitions. Keep the optional Sources slide outside the timed run; the timer never exceeds 8:30.

## Record or export as video

There is no video export built into the project. To record a presentation:

1. Open the deck in a desktop browser and close other windows or notifications.
2. Start a screen recording tool (for example, OBS Studio, PowerPoint/OS screen recording, or the built-in recorder on your system).
3. Double-click the play button for full-screen mode, open speaker notes if you need the script visible on your presenter display, then start presentation mode.
4. Record the deck and your narration. For a clean recording, capture the browser display without the notes drawer; presenter notes can be kept on a second monitor.
5. Stop the recording and export or convert it to MP4 in the recording tool.

For a manual recording, use the arrow keys to advance and pause between slides. Browser screen recording captures the animated visuals in real time; it does not create a separate slide video file.

## Project files

- `index.html` — slide content, inline SVG diagrams, controls, and speaker notes panel
- `styles.css` — responsive layout, marine palette, diagrams, and motion
- `app.js` — navigation, pacing timer, interactive component labels, and slide-specific animation
- `IMAGE-CREDITS.md` — image attributions and licence records
- `download-images.ps1` — downloads and verifies credited image assets, then switches the presentation to local paths
- `assets/` — image destination populated by `download-images.ps1`

## Publish on GitHub Pages

1. Commit and push `index.html`, `styles.css`, `app.js`, `README.md`, and `IMAGE-CREDITS.md` to the repository's publishing branch (usually `main`).
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Wait for the Pages deployment to finish and open the URL shown in the Pages settings.

Keep the HTML, CSS, and JavaScript files at the selected publishing root so their relative paths continue to work. Before publishing, run `download-images.ps1` to include the image files in the repository; this lets GitHub Pages serve local copies while preserving the original licence credits.

