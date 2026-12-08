# Tidal Barrage Technology

A self-contained, animated presentation for a 10–12 minute university English class talk. The deck uses plain HTML, CSS, SVG, and vanilla JavaScript; it has no build step or runtime dependencies.

## Run locally

1. Keep `index.html`, `styles.css`, and `app.js` in the same folder.
2. Open `index.html` in a recent desktop browser (Chrome, Edge, Firefox, or Safari).
3. Use the bottom controls or keyboard to present. The Google Fonts import is optional; the page falls back to system sans-serif fonts if offline.

You can also serve the folder with any static web server. For example, from this directory run `python -m http.server 8000`, then open `http://localhost:8000`.

## Presentation controls

- **Right arrow / Space / Page Down:** next slide
- **Left arrow / Page Up:** previous slide
- **N:** open or close speaker notes
- **Escape:** close speaker notes
- **On-screen controls:** previous, next, or jump using the slide dots
- **Notes:** use the Notes button in the header to show the English speaking script. The Sources slide has a short note too.
- **Sources:** on the conclusion slide, use `+ Sources` to include the optional references slide. Use it again to return to the conclusion.
- **Presentation mode:** press the play button to start the 10-minute countdown and auto-advance at about one minute per main slide. Press pause to stop. Double-click the play button to enter or exit browser full screen.

The pacing timer is a guide: the speaker notes are written to support a 10–12 minute talk with pauses for slide transitions and audience attention. Adjust the pace as needed.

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

