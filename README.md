# Bitfocus Companion Module: PDF Presenter Suite

Official Bitfocus Companion connection module to control **PDF Presenter Suite** from Elgato Stream Deck and hardware broadcast controllers.

<p>
  <a href="https://github.com/SHARUNJOSEPH/companion-module-pdf-presenter-suite/releases/download/v1.0.4/pdf-presenter-suite-1.0.4.tgz">
    <img src="https://img.shields.io/badge/Download-Latest%20Module%20(v1.0.4%20.tgz)-2ea44f?style=for-the-badge&logo=github&logoColor=white" alt="Download Latest Companion Module (.tgz)" />
  </a>
  <a href="https://github.com/SHARUNJOSEPH/companion-module-pdf-presenter-suite/releases/latest">
    <img src="https://img.shields.io/github/v/release/SHARUNJOSEPH/companion-module-pdf-presenter-suite?style=for-the-badge&color=0078D4&label=Latest%20Release" alt="Latest Release" />
  </a>
</p>

---

## Download & Installation

### Option 1: Download Prebuilt Module Package (`.tgz`)

1. Download the latest packaged module from GitHub Releases:
   - [**Download `pdf-presenter-suite-1.0.4.tgz` (v1.0.4)**](https://github.com/SHARUNJOSEPH/companion-module-pdf-presenter-suite/releases/download/v1.0.4/pdf-presenter-suite-1.0.4.tgz)
   - [**Browse All Releases**](https://github.com/SHARUNJOSEPH/companion-module-pdf-presenter-suite/releases)
2. Open **Bitfocus Companion** in your browser.
3. Go to **Modules** → **Import module package** and select the downloaded `pdf-presenter-suite-1.0.4.tgz` file.

### Option 2: Build from Git Source

```bash
git clone https://github.com/SHARUNJOSEPH/companion-module-pdf-presenter-suite.git
cd companion-module-pdf-presenter-suite
yarn install
npm run package
```

This generates `pdf-presenter-suite-<version>.tgz` in the repository root, which you can import directly into Bitfocus Companion.

---

## Features

- 🟢 **Slide Navigation**: Next Slide, Previous Slide, First Slide, Last Slide, and direct jump to any slide number (`goto`).
- ⬛ **Stage Curtains**: Instant toggle for Blackout (`blackout`) and Whiteout (`whiteout`) screens with dynamic color feedbacks.
- ⏱️ **Presentation Timers**: Start, resume, pause, and reset the presenter countdown stopwatch.
- 📢 **Audience Banners & Stage Alerts**: Trigger lower-third ticker banners and dispatch live messages to Presenter Cockpit or Stage Confidence Monitor.
- 📊 **Dynamic Variables**: Real-time slide counter (`$(pdf-presenter-suite:slide_text)`), active slide number, total slides, and connection state.
- 🎨 **Pre-Styled Presets**: Drag-and-drop ready buttons with high-contrast color coding and active feedbacks.

---

## Requirements

- **Bitfocus Companion**: v3.0.0 or later.
- **PDF Presenter Suite**: v1.1.0 or later running on the local network.

---

## Configuration

1. In Bitfocus Companion, add an instance of **PDF Presenter Suite**.
2. Enter the **Target Host / IP Address**:
   - `127.0.0.1` (if Companion and PDF Presenter Suite are on the same machine).
   - Your presentation laptop's local IP address (e.g. `192.168.1.100`) if running over Wi-Fi/Ethernet.
3. Set **API Port** (default: `3003`).
4. Companion will display an **OK** status as soon as communication is established.

---

## Creator & License

Developed by **Joseph Sharun**.  
Licensed under the [MIT License](LICENSE).
