# CityScan – Agentic Urban Planning UI

> A modern, glass‑morphism‑styled web app that lets you explore a 3‑D‑ish city canvas, upload site‑survey files, toggle settings, and export the view as PNG. Built with **Next.js (App Router)**, **React**, **TypeScript**, and **Vanilla CSS**.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Installation & Development](#installation--development)
3. [Folder Structure](#folder-structure)
4. [Core Components](#core-components)
5. [Global State (`AppContext`)](#global-state-appcontext)
6. [UI Interactions](#ui-interactions)
7. [Screenshots](#screenshots)
8. [Future Enhancements](#future-enhancements)
9. [License](#license)

---

## Project Overview

CityScan provides a **digital twin** of a city block rendered on an HTML canvas. Users can:

- Switch between **Default**, **Solar Exposure**, and **Wind Flow** analysis modes.
- **Upload** site‑survey files (PDF, DOC, images) via drag‑and‑drop.
- **Toggle grid visibility** and adjust **animation speed** in a Settings drawer.
- **Export** the current canvas view as a PNG image.

All UI elements follow a premium glass‑morphism design with smooth micro‑animations.

---

## Installation & Development

```bash
# Clone the repository (once pushed to GitHub)
git clone https://github.com/<your‑username>/cityscan.git
cd cityscan

# Install dependencies
npm install

# Run the development server
npm run dev
# Open http://localhost:3000 in your browser
```

> The project is already running in the scratch workspace (`npm run dev`). Use the URL above to view the UI.

---

## Folder Structure

```
CityScan/
├─ .git/                # Git history
├─ .next/               # Next.js build artefacts
├─ app/
│   ├─ layout.tsx       # Wraps the app with <AppProvider>
│   └─ page.tsx         # Main page – renders Sidebar + MapViewport
├─ components/
│   ├─ CityCanvas.tsx   # Canvas rendering, exportPNG, mode handling
│   ├─ MapViewport.tsx  # Controls, overlay, Settings drawer toggle
│   ├─ Sidebar.tsx      # Brand, navigation, chat UI, file list
│   ├─ UploadArea.tsx   # Drag‑and‑drop file uploader
│   └─ SettingsDrawer.tsx # Grid & animation controls
├─ lib/
│   └─ AppContext.tsx   # Global React context (mode, settings, files)
├─ public/              # Static assets (favicon, etc.)
└─ README.md            # <‑‑ you are reading this!
```

---

## Core Components

### `AppContext.tsx`
- **Purpose:** Centralised client‑side state.
- **Exports:**
  - `AnalysisMode` (`'default' | 'solar' | 'wind'`)
  - `Settings` interface (`showGrid`, `animationSpeed`)
  - `UploadedFile` interface (`name`, `size`, `type`, `url`)
  - `AppProvider` – wraps the whole app.
  - `useAppContext` hook for consuming the context.
- **Features:**
  - `mode` & `setMode`
  - `settings` & `setSettings`
  - `uploadedFiles` array & `addFile` helper.

### `Sidebar.tsx`
- Renders the **brand**, navigation tabs (**Assistant**, **Documents**), and the **chat UI**.
- Imports `UploadArea` and displays the list of uploaded files from context.
- Handles active tab state and input field for chat.

### `UploadArea.tsx`
- Drag‑and‑drop zone with fallback file‑input.
- Calls `addFile` from `AppContext` to store file metadata.
- Styled with glass‑morphism (see `UploadArea.module.css`).

### `CityCanvas.tsx`
- Renders an isometric city using the HTML canvas.
- Exposes a `CityCanvasHandle` with:
  - `setMode(mode)` – switches analysis mode.
  - `exportPNG()` – downloads the canvas as a PNG.
- Consumes `settings` from context to:
  - Show/hide the grid (`settings.showGrid`).
  - Adjust rotation speed (`settings.animationSpeed`).

### `MapViewport.tsx`
- Contains the **control bar** (mode buttons, export PNG, settings drawer toggle).
- Holds a `ref` to `CityCanvas` for mode changes and PNG export.
- Renders overlay labels, cursor tooltip, and status bar.
- Opens `SettingsDrawer` when the gear icon is clicked.

### `SettingsDrawer.tsx`
- Slide‑in drawer from the right.
- Controls:
  - **Show Grid** checkbox.
  - **Animation Speed** slider (0.5× – 2×).
- Calls `setSettings` from context and closes on “Apply”.

---

## Global State (`AppContext`)

The context lives in `lib/AppContext.tsx` and is injected at the root via `app/layout.tsx`:

```tsx
import { AppProvider } from '@/lib/AppContext';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
```

All components consume the context with:

```tsx
const { mode, setMode, settings, setSettings, uploadedFiles, addFile } = useAppContext();
```

---

## UI Interactions

| Interaction | What Happens |
|------------|--------------|
| **Click “Solar Exposure”** | Canvas grid changes to a warm yellow tint and solar‑heat overlay appears. |
| **Click “Wind Flow Analysis”** | Animated wind‑flow lines are drawn over the city. |
| **Upload a file** (drag‑and‑drop or click) | File metadata is stored in context and appears in the sidebar’s uploaded‑files list. |
| **Export PNG** (download icon) | `CityCanvas.exportPNG()` creates a data‑URL and triggers a download (`cityscan_<mode>_<timestamp>.png`). |
| **Open Settings** (gear icon) | Drawer slides in; toggling *Show Grid* hides the grid, moving the slider changes rotation speed. |
| **Send a chat message** | Input text is captured; currently no backend, but the UI shows the sent message bubble. |

---

## Screenshots

> Replace the placeholder image paths with actual screenshots from your local run (e.g., `./screenshots/home.png`).

| Feature | Screenshot |
|---------|------------|
| Home / Sidebar | ![Home](/assets/screenshots/home.png) |
| Upload Area (Documents tab) | ![Upload](/assets/screenshots/upload.png) |
| Solar Exposure mode | ![Solar](/assets/screenshots/solar.png) |
| Wind Flow mode | ![Wind](/assets/screenshots/wind.png) |
| Settings Drawer open | ![Settings](/assets/screenshots/settings.png) |
| Exported PNG (example) | ![Export](/assets/screenshots/export.png) |

*Create an `assets/screenshots` folder in the repo and drop the images there.*

---

## Future Enhancements

- **Backend integration** for persisting uploaded files and chat history.
- **AI assistant** (Gemini 3 Pro) to generate design suggestions based on uploaded site surveys.
- **Real‑world data overlays** (weather, solar irradiance, wind maps).
- **Accessibility improvements** (ARIA labels, keyboard navigation).
- **Unit & integration tests** with Jest & React Testing Library.

---

## License

MIT © 2026 Hitarth Bhavsar

---

*Generated by Antigravity – your AI‑powered coding assistant.*
