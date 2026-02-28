# 🔴 MAGIC PHOTOBOOTH
### Stranger Things Themed | Gesture-Controlled | Auto-Save Strips

---

## SETUP (takes ~2 minutes)

### 1. Install Node.js
Download from https://nodejs.org (LTS version)

### 2. Install dependencies
```bash
cd magic-photobooth
npm install
```

### 3. Run
```bash
npm start
```

---

## HOW IT WORKS

1. **Open the app** — live camera feed appears instantly
2. **Show a 👍 THUMBS UP** to the camera and hold it for ~1.5 seconds
3. The gold ring fills up → capture sequence begins automatically
4. **Countdown → FLASH → photo**, repeated 4 times
5. The strip is generated and **auto-saved** to:
   - **Mac/Linux**: `~/Pictures/MagicPhotobooth/`
   - **Windows**: `C:\Users\YourName\Pictures\MagicPhotobooth\`
6. Your file explorer opens to the saved strip automatically

---

## STRIP SPECS
- **Size**: 10cm × 28cm
- **Resolution**: 300 DPI (print-ready)
- **Format**: PNG
- **Filename**: `magic-strip-YYYY-MM-DD-HH-MM-SS.png`

---

## GESTURES SUPPORTED
| Gesture | Action |
|---------|--------|
| 👍 Thumbs Up (hold 1.5s) | Start capture sequence |
| ✌ Peace Sign | Detected (no action — extend to trigger if you want!) |

---

## TROUBLESHOOTING

**Camera not working?**
- Make sure no other app is using the camera
- On Mac: System Preferences → Privacy → Camera → allow Terminal/Electron

**MediaPipe not loading?**
- The app needs internet on first launch to download the hand-detection model (~10MB)
- After first run it's cached and works offline

**Files not saving?**
- Check `~/Pictures/MagicPhotobooth/` exists (app creates it automatically)
- On Windows, run as administrator if permission denied

---

## PROJECT STRUCTURE
```
magic-photobooth/
├── main.js        — Electron main process (window + file saving)
├── preload.js     — Secure IPC bridge
├── index.html     — Full UI + camera + gesture detection
├── package.json   — Dependencies
└── README.md      — This file
```
