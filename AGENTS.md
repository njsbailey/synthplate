# Roland S-1 & Music Gear Guides: Pretext Layout Guidelines

## 1. Zero-Telemetry Production UI
- **Never expose technical debug metrics in production:** Keep all measurement telemetry, performance labels, and internal details like preparation speeds (`prep: 0.12ms | layout: 0.05ms`), height figures (`Height: 180px`), line count indicators (`12 L`), or tech badges (`PRETEXT ARITHMETIC`) hidden from the user-facing interface.
- **Maintain focus on utility:** The app is a premium guide for electronic music hardware. Maintain professional aesthetic discipline without decorated technical/system clutter.

## 2. Integrated & Intuitive Interaction Rules
- **Tile Interaction:** Maintain card tiles as responsive, direct trigger targets. When clicked, active/completed device tiles should open the corresponding interactive manual immediately.
- **No Redundant Triggers:** Keep the footprint clean. Do not add redundant or busy double-deck buttons, unrequested "sim" links, or duplicate launcher paths on the tiles. Let clicks on the card trigger the selection cleanly.
- **Keyboard & Multi-Select:** Focus states must expand naturally. Accordion drawers within card elements must handle toggle propagation cleanly via `e.stopPropagation()` to avoid double triggering card selections.

## 3. High-Fidelity Font Mapping
- **Pixel-for-Pixel Font Convergence:** For exact mathematical heights, always align the Offscreen Canvas font configuration perfectly with the CSS style parameters applied to the container.
- **Target Typography Specification:**
  - Font Family: `ui-sans-serif, system-ui, -apple-system, sans-serif`
  - Font Size: `13px` (`0.8125rem` / `text-sm` custom values)
  - Line Height: `18px` (`leading-relaxed` or exact block offsets)
- **Calculated Constraint Margin:** Always deduct precise horizontal paddings (e.g. `paddingOffset = 48` for class `p-6` on side frames) before running the `layout()` wrap calculations to prevent text clipping or horizontal spill.

## 4. Layout Loop and Infinite Jitter Mitigation
- **Observer Anchoring:** Always attach `ResizeObserver` nodes to stable, stationary parent wrappers.
- **Never Observe height-mutable blocks:** Latching a ResizeObserver to a collapsible drawer or dynamic body whose vertical height shrinks or grows in response to state modifications will trigger rapid, infinite trigger cycles, layout thrashing, and high CPU usage. Observe stable width containers and calculate heights safely.
