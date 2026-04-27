# Design System Strategy: The Bold Distributor

## 1. Overview & Creative North Star
The North Star of this design system is **"Kinetic Heritage."** 

We are not just building a distribution interface; we are creating a digital environment that captures the energy of a global leader while maintaining the surgical precision of modern logistics. This system moves away from static, boxy layouts in favor of an editorial, high-velocity aesthetic. We achieve this through **Intentional Asymmetry**—where large-scale typography breaks traditional grid lines—and **Tonal Depth**, using the iconic red not just as a highlight, but as a structural force. The goal is a "Premium Industrial" feel: robust enough for high-volume data, yet elegant enough for a boardroom presentation.

---

## 2. Colors: The Power of Monochromatic Intensity
The palette is anchored by the classic Red, but its sophistication comes from how it interacts with light and surface.

### Color Principles
- **The "No-Line" Rule:** Visual separation is achieved through background shifts, never 1px borders. Use `surface_container_low` against `surface` to define regions. This creates a "molded" look rather than a "sketched" look.
- **Surface Hierarchy & Nesting:** Treat the UI as layers of physical material. A dashboard (using `surface`) might host a data module (using `surface_container`), which in turn contains interactive cards (`surface_container_lowest`). This creates natural focus without visual clutter.
- **The "Glass & Gradient" Rule:** To prevent the bold red from feeling "flat" or "dated," use subtle linear gradients (e.g., `primary` to `primary_container`) on large CTAs. For floating navigation or overlays, utilize **Glassmorphism**: apply `surface` colors at 80% opacity with a `24px` backdrop blur to let the brand colors bleed through.
- **Signature Textures:** Use `primary_fixed_dim` for subtle background washes in empty states to maintain energy even when content is sparse.

---

## 3. Typography: Editorial Authority
By pairing **Manrope** for impact and **Inter** for utility, we balance heritage with modern efficiency.

- **Display & Headlines (Manrope):** These are your "billboard" moments. Use `display-lg` with tight letter-spacing (-0.02em) to create an authoritative, established presence. Don't be afraid of asymmetrical placement—let headlines bleed toward the edge of the container.
- **Title & Body (Inter):** The "Workhorse." Inter provides maximum legibility for SKU numbers, logistics tracking, and inventory lists. Use `title-md` for high-level data points to ensure they feel "active" and professional.
- **Labels (Inter):** Use `label-sm` in all-caps with increased letter-spacing (+0.05em) when paired with `on_surface_variant` for a technical, distributor-grade feel.

---

## 4. Elevation & Depth: The Layering Principle
We move away from the "shadow-on-white" trope. Depth in this system is a result of **Tonal Layering.**

- **The Stack:** Place a `surface_container_lowest` card on a `surface_container_low` background. This creates a "soft lift" that feels architectural.
- **Ambient Shadows:** Standard shadows are forbidden. When elevation is required (e.g., a floating Action Button), use an extra-diffused shadow: `offset: 0, 12px; blur: 32px; color: rgba(27, 27, 28, 0.06)`. This mimics natural light falling across a professional workspace.
- **The "Ghost Border" Fallback:** If a boundary is strictly required for accessibility (e.g., an input field), use the `outline_variant` token at **20% opacity**. It should be felt, not seen.
- **Glassmorphism:** Use semi-transparent layers for modals. A modal using `surface_container_highest` at 90% opacity with a blur effect ensures the user never loses context of the "Distribution Floor" beneath.

---

## 5. Components: Precision Engineered
Every component follows the **ROUND_EIGHT (0.5rem)** corner radius to maintain a modern, approachable, yet professional silhouette.

- **Buttons:** 
    - *Primary:* `primary` background with `on_primary` text. No border. Use a subtle gradient to `primary_container` for a high-end "liquid" feel.
    - *Secondary:* `secondary_container` background with `on_secondary_container` text. 
- **Input Fields:** Use `surface_container_high` as the background. Forgo the bottom line; instead, use a 2px `primary` indicator only on the "Focus" state.
- **Cards & Lists:** **Strictly prohibit divider lines.** Use vertical spacing (e.g., 24px/32px) or a subtle shift to `surface_container_low` to distinguish between list items. This keeps the data-heavy distributor screens from feeling like a spreadsheet.
- **Chips:** Use `tertiary_container` for "Status" chips (e.g., "In Transit") to provide a professional blue contrast to the primary red, ensuring the red remains reserved for "Action" and "Brand."
- **Floating Inventory Counters:** Small, high-contrast bubbles using `primary` with `display-sm` scaled down, floating over image containers to show stock levels.

---

## 6. Do's and Don'ts

### Do:
- **Do** use large amounts of "Negative Space" around hero elements. It conveys scale and confidence.
- **Do** use `primary` red for navigation highlights and critical CTAs only. If everything is red, nothing is urgent.
- **Do** lean into the "Editorial" layout—let images and text overlap slightly to create depth.

### Don't:
- **Don't** use 1px solid black or grey borders. They break the fluid, premium feel of the system.
- **Don't** use standard "Drop Shadows." Stick to the ambient, low-opacity values defined in the Layering Principle.
- **Don't** use pure black (#000000) for text. Always use `on_surface` (#1b1b1c) to keep the typography feeling integrated and expensive.
- **Don't** clutter screens. If a distributor needs more data, use "Nesting" (containers within containers) rather than adding more lines and boxes.

---

## 7. Token Summary
- **Primary:** #bc0005 (The Pulse)
- **Surface:** #fcf9f8 (The Canvas)
- **Rounding:** 0.5rem (The Signature Radius)
- **Typography:** Manrope (Impact) / Inter (Function) 