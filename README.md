# Gear Guide — Interactive Studio Hardware Manuals

An interactive, vector-based reference guide for electronic music hardware, synthesizers, sequencers, multi-effects, and studio audio interfaces. 

Instead of flipping through dense PDF manuals or menu-diving on tiny OLED screens, **Gear Guide** lets you click directly on high-precision SVG hardware faceplates to inspect primary controls, hidden `[FUNC]` / `[SHIFT]` secondary button combinations, signal-flow architectures, and complete MIDI CC implementations.

---

## Included Hardware Guides

| Instrument / Interface | Firmware | Highlights Covered |
| :--- | :---: | :--- |
| **Hologram Electronics Chroma Console** | `v1.04` | Modular signal routing (`Character` → `Movement` → `Diffusion` → `Texture`), Gesture macro recording, Capture loop routing, calibration, and full MIDI CC map. |
| **Torso Electronics T-1** | `v2.0` | 16-track algorithmic Euclidean sequencing, `[VALUE]` + knob secondary layers, Random modulation routing, tonal scales, and Ableton Link / MIDI sync. |
| **Elektron Digitakt II** | `v1.03` | 16 stereo/mono tracks, 5 machine types (Werp, Stretch, Repitch, Slice, Oneshot), Euclidean generator, Trig Conditions, Page Loop, and Overbridge / MIDI implementation. |
| **Elektron Syntakt** | `v1.21` | 12-track hybrid drum & synth computer (4 analog + 8 digital tracks), Analog FX Block routing, `[FUNC]` shortcuts, Trig Modifiers, and NRPN/CC specs. |
| **Roland AIRA Compact S-1** | `v1.02` | SH-101 inspired polysynth, D-Motion control, Step Loop, Sub-oscillator & Noise mixer,Chop/Draw osc modes, and TRS Type-A MIDI CC reference. |
| **Universal Audio Apollo Twin X** | `Gen 2` | Unison™ mic preamp impedance modeling, UAD-2 realtime DSP monitoring, monitor controller linking, CUE mixing, and ADAT optical expansion. |
| **Focusrite Scarlett 18i20** | `4th Gen` | 18-in / 20-out rackmount interface, Multi-Channel Auto Gain, Clip Safe, Air Mode (Presence & Harmonic Drive), Dual ADAT S/MUX, and Focusrite Control 2 routing. |

---

## Key Features

- **1:1 Interactive Vector Faceplates:** Custom-built, scalable SVG hardware diagrams with clickable knobs, encoders, pads, footswitches, and rear I/O ports.
- **Circuit-Board Callout System:** Selecting any control draws a dynamic schematic trace from the physical control to an inspection card detailing its primary function, shift-layer shortcuts, pro tips, and MIDI CC number.
- **Multi-Mode Inspection:**
  - **Explore Mode:** Click any knob, button, or port to inspect its primary and secondary parameters.
  - **Shortcuts / Shift View:** Highlights every control with a hidden `[SHIFT]`, `[FUNC]`, or dual-button combo.
  - **MIDI & Signal Flow:** Dedicated MIDI CC tables, TRS Type-A/B wiring guides, and internal routing diagrams.
- **Pretext Offscreen Canvas Layout Engine:** Deterministic text measurement and height calculation (`utils/pretext.ts`) using `OffscreenCanvas` for zero-reflow accordion drawers and responsive callout cards.
- **Responsive Pan & Zoom Stage:** Pinch-to-zoom, scroll-wheel zoom, and click-and-drag panning on desktop and mobile viewports.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 6](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Animations:** [Motion](https://motion.dev/) (`motion/react`)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## Getting Started

### Prerequisites
- **Node.js** `v18+` (or `v20+` recommended)
- **npm** `v9+`

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/gear-guide.git
cd gear-guide

# Install dependencies
npm install

# Start the development server (runs on http://localhost:3000)
npm run dev
```

### Build & Typecheck

```bash
# Run TypeScript type checking
npm run lint

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```text
├── App.tsx                        # Main 7-device studio grid & view router
├── components/
│   ├── layout/GuideLayout.tsx     # Shared layout wrapper for hardware manuals
│   └── ui/
│       ├── CircuitBoardPrimitives.tsx # Schematic trace lines & callout card positioning
│       ├── DeviceCard.tsx         # Studio landing grid cards with workflow accordions
│       ├── DeviceInfoCard.tsx     # Parameter inspection panel (Primary, Shift, Tips, MIDI)
│       ├── PedalPrimitives.tsx    # Shared interactive SVG zones, knobs & buttons
│       ├── PretextAccordion.tsx   # OffscreenCanvas-measured zero-jitter accordion
│       └── PretextZoomStage.tsx   # Interactive pan/zoom viewport for SVG faceplates
├── features/
│   ├── apollo/                    # UA Apollo Twin X Gen 2 manual, SVG & data
│   ├── chroma/                    # Hologram Chroma Console manual, SVG, rear I/O & MIDI
│   ├── digitakt/                  # Elektron Digitakt II manual, SVG & MIDI CC guide
│   ├── s1/                        # Roland S-1 Tweak Synth manual, SVG & MIDI widget
│   ├── scarlett18i20/             # Focusrite Scarlett 18i20 4th Gen manual, SVG & data
│   ├── syntakt/                   # Elektron Syntakt manual, SVG & MIDI CC guide
│   └── t1/                        # Torso T-1 Algorithmic Sequencer manual, SVG & data
└── utils/
    └── pretext.ts                 # OffscreenCanvas text measurement & line-wrap engine
```

---

## Contributing

Contributions, firmware updates, additional `[FUNC]` / `[SHIFT]` workflow tips, and new hardware faceplates are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/new-device-or-tip`)
3. Commit your changes (`git commit -m "Add firmware v1.10 shortcuts"`)
4. Push to the branch (`git push origin feat/new-device-or-tip`)
5. Open a Pull Request

---

## Disclaimer & License

All product names, logos, and brands (Hologram Electronics, Torso Electronics, Elektron, Roland, Universal Audio, Focusrite) are property of their respective owners and are used in this project strictly for educational and reference purposes.

Released under the [MIT License](LICENSE).
