# Corne Companion

[![CI](https://github.com/patbaumgartner/corne-companion/actions/workflows/ci.yml/badge.svg)](https://github.com/patbaumgartner/corne-companion/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Windows](https://img.shields.io/badge/Windows-0078D4?style=flat-square&logo=windows)
![Tauri](https://img.shields.io/badge/Tauri%202.0-23D5AB?style=flat-square&logo=tauri)

Always-on-top keyboard layer companion for the **W-Corne split keyboard** — see every layer, catch layout mismatches, and learn your new keyboard super fast.

![Corne Companion overlay demo](https://raw.githubusercontent.com/patbaumgartner/corne-companion/main/public/demo.gif)

## ✨ Features

- **Layered keyboard visualization** — All 8 layers rendered at once (or switch to single-layer view) with proper key positions
- **Live key highlighting** — See which keys you're pressing in real-time
- **Layer switching** — Click tabs or hold MO-layer keys; visual feedback when active
- **OS keyboard layout detection** — Big warning if your Windows keyboard layout doesn't match the keymap (e.g., US QWERTY vs German QWERTZ)
- **Spaced repetition typing tutor** — Practice mode uses proven keybr.com algorithm: adaptive difficulty, focus on weak keys, phonetic word generation
- **Configurable overlay** — Position, size, opacity, click-through mode
- **Apple design-inspired** — Clean, minimal, subtle shadows, no dark patterns

## 🎯 Why This Exists

If you've recently switched to a **W-Corne split keyboard** (especially with a Miryoku or Colemak-DH layout), you're probably used to looking at your keyboard to find keys. Corne Companion helps you learn by:

1. **Showing all layers at once** — No mental stack tracking; see where every key is on every layer
2. **Highlighting pressed keys** — Muscle memory reinforcement
3. **Detecting layout mismatches** — US keyboard users loading German layouts get an immediate warning
4. **Daily practice bursts** — The typing tutor gives you short, effective practice sessions

## 🚀 Getting Started

### Prerequisites

- **Windows 10 or later** (64-bit)
- **Node.js 22+** (for development)
- **Rust + Tauri** (optional for building)

### Download

Pre-built installers are available in the [Releases](https://github.com/patbaumgartner/corne-companion/releases) tab.

### Build from Source

```bash
git clone https://github.com/patbaumgartner/corne-companion.git
cd corne-companion
npm install
npm run dev        # development server at http://localhost:5173
npm run tauri:dev  # launch Tauri dev window
npm run tauri:build # build Windows installer (requires Windows or MinGW-windres)
```

## ⚙️ Configuration

The overlay supports:
- **Position**: Drag the title bar to move
- **Size**: Resize handles on corners
- **Opacity**: 0.0 - 1.0 (semi-transparent)
- **Layer view**: Show all layers or focus on active layer
- **Click-through**: Let clicks pass through to underlying apps

## 📚 How the Typing Tutor Works

Based on the research-backed **keybr.com** algorithm:

1. **Adaptive difficulty** — If you struggle with certain keys, you'll get more practice with them
2. **Spaced repetition** — Review weak keys just before you're about to forget them
3. **Phonetic words** — Generated from your actual keymap, so you learn real key combinations

## 🤝 Contributing

Contributions welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for development setup and expectations.

## 📄 License

[MIT](LICENSE) © Patrick Baumgartner

## Attribution

Inspired by the excellent [w-corne-visualizer](https://github.com/patbaumgartner/w-corne-visualizer) project for its clean architecture and thorough testing practices.