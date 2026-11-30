# 🚀 Interactive Cursor Tracking & Rocket Launch Transition Component

An extractable, standalone web component featuring:
- **Interactive Cursor-Tracked Astronaut Head**: As you move the mouse horizontally, the astronaut's head looks directly at your cursor via smooth video frame scrubbing.
- **Tactile 3D "PUSH ME" Button**: Realistic bevel, radial lighting, press physics, and hover state.
- **Pneumatic Helmet Visor Seal**: Drops and locks over the helmet when the button is clicked.
- **Embedded Web Audio Synthesizer**: Generates mechanical pneumatic clicks, deep sub-bass rocket thrust roar, and cosmic hyperdrive warp sounds via the standard Web Audio API with **zero external audio files**.
- **High-Tech SVG Rocket Launch**: Fully animated vector spacecraft with thruster plasma plume, glowing thruster flicker, and dynamic spark shower.
- **Hyperdrive Speed Tunnel & Flash**: Cockpit rumble screen shake, repeating radial warp lines, and hyperdrive flash transitioning smoothly into the next page.

---

## 📁 Folder Structure

```
rocket-launch-intro/
├── assets/
│   └── helmet-cutout.png      # High-res helmet visor cutout asset
├── index.html                 # Self-contained HTML with hero & rocket transition
├── styles.css                 # Modular, scoped CSS with animations & layout
├── script.js                  # Video scrubber, Web Audio synth & transition logic
└── README.md                  # Integration & customization guide
```

---

## ⚡ Quick Start (How to Run Immediately)

1. **Option 1: Direct Browser**
   - Just open `index.html` in Chrome, Edge, Firefox, or Safari.
2. **Option 2: Local Web Server**
   ```bash
   # From inside the rocket-launch-intro folder:
   npx serve .
   # or
   python -m http.server 8000
   ```
   Open `http://localhost:8000` or `http://localhost:3000` in your browser.

---

## 🛠️ How to Customize for Your Next Project

### 1. Change the Hero Titles
In `index.html` (lines 28–32):
```html
<section class="copy-block" aria-labelledby="hero-title">
  <h1 id="hero-title">Your Project Name</h1>
  <p class="subtitle">~ Your Tagline or Name</p>
</section>
```

### 2. Change the Rocket Launch HUD Destination Text
In `index.html` (lines 53–55):
```html
<div class="launch-hud">
  ...
  <h2 class="hud-destination">YOUR DESTINATION NAME</h2>
</div>
```

### 3. Redirect to Another Page or File (e.g. `home.html` / `dashboard.html`)
Open `script.js` and edit the `CONFIG` block at the top:
```javascript
const CONFIG = {
  headVideoUrl: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e1b48476-24ab-456a-bb12-13e63bc60973.mp4',
  enableAudio: true,

  // Change null to your target URL or page:
  redirectUrl: 'main.html'   // <--- When the rocket launches, it will redirect here!
};
```
If `redirectUrl` is `null`, it will smoothly reveal the in-page `<section id="destinationPage">` instead.

---

## 📦 Integrating Into an Existing Project

### Step 1: Copy Assets
Copy the `rocket-launch-intro` folder or its `assets/helmet-cutout.png` into your project's assets folder.

### Step 2: Include the CSS
Link `styles.css` in your `<head>`:
```html
<link rel="stylesheet" href="path/to/styles.css" />
```

### Step 3: Copy the HTML Structure
Copy:
1. `<main class="stage" id="stage">...</main>` (Hero section)
2. `<div id="rocketTransition" class="rocket-transition">...</div>` (Rocket animation overlay)
3. `<div class="hyperdrive-flash" id="hyperdriveFlash"></div>` (White flash)

### Step 4: Include `script.js`
Add before `</body>`:
```html
<script src="path/to/script.js"></script>
```

---

## 🔊 Audio Effects Note
All audio effects (pneumatic visor seal, rocket roar, hyperdrive warp) are synthesized in real-time using JavaScript's native `AudioContext` (Web Audio API). You do **not** need to host, license, or download any `.mp3` or `.wav` sound files!
