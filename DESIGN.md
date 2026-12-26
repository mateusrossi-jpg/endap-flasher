---
name: "endAP Industrial Instrumentation"
description: "High-contrast dark workbench and industrial instrumentation design system for endAP PLC Ladder, HMI, and ESP32 controller tools."
source: "stitch://projects/4951889502892463693/files/DESIGN.md"
---

## Overview

**endAP Industrial Instrumentation** is a precision dark-mode design system built for industrial automation engineers, PLC programmers, and field technicians working with ESP32 controllers. It prioritizes operational trust, scannability under workshop or panel lighting, and zero-ambiguity hardware telemetry.

The aesthetic is **Tactile Workbench Instrumentation**: deep slate-charcoal surfaces prevent glare and halation, a high-contrast cyan primary accent anchors active controls and connection states, and strict semantic status badges (`OK/Pronto`, `Aviso`, `RUN`, `STOP/Falha`) communicate controller state at a glance. All firmware versions, baud rates, SHA-256 hashes, GPIO pins, IP addresses, and serial logs are rendered in a dedicated monospace face with tabular numerals. Generic marketing gradients, glassmorphism, and decorative glows are strictly excluded.

## Colors

- **Primary:** `#49D7F4` (`on-primary: #00363F`, `primary-container: #00B8D4`)
- **Surfaces:** `#0E1416` (`surface`), `#090F11` (`surface-container-lowest`), `#161D1E` (`surface-container-low`), `#1A2122` (`surface-container`), `#252B2D` (`surface-container-high`), `#303638` (`surface-container-highest`)
- **Text & Borders:** `#DEE3E5` (`on-surface`), `#BBC9CD` (`on-surface-variant`), `#869397` (`outline`), `#3C494C` (`outline-variant`)
- **Semantic Status:** `#22C55E` (`status-ready`), `#10B981` (`status-run`), `#F59E0B` (`status-warning`), `#EF4444` (`status-fault`)

## Typography

- **Headings / Wordmarks:** `Archivo` (600, 700)
- **Operational Copy / Labels:** `Reddit Sans` (400, 600)
- **Technical Telemetry / Logs:** `Source Code Pro` (500, 600) with `tabular-nums`

## Shapes & Motion

- **Radii:** `4px` (badges, progress tracks, terminal wells), `6px` (buttons, inputs), `8px` (cards), `9999px` (pills)
- **Elevation:** Tonal surface stepping + `1px` `#3C494C` borders. Zero drop shadows, backdrop blurs, or decorative gradients.
- **Motion:** `100ms ease-out` state changes; respects `prefers-reduced-motion`.
