# Design System Strategy: The Kinetic Pulse

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Kinetic Pulse."** 

Unlike traditional fitness apps that rely on static grids and aggressive, solid blocks of color, this system treats the interface as a living, breathing organism. We are moving away from "utilitarian tracking" toward "digital performance editorial." The aesthetic balances the raw energy of high-intensity neon with the sophisticated depth of a premium dark-mode environment.

To break the "template" look, we utilize **intentional asymmetry**. Hero sections should feature overlapping elements—typography bleeding into glass containers, and image masks that break the 2xl corner radius. This system feels intentional, curated, and high-velocity.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a deep, celestial void (`#131318`), punctuated by high-frequency accents that signify energy and action.

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for sectioning. We define space through **Tonal Transitions**. To separate a workout module from the dashboard background, shift from `surface` to `surface-container-low`. The eye should perceive a change in depth, not a hard "fence."

### Surface Hierarchy & Nesting
Treat the UI as layers of frosted obsidian. 
*   **Base:** `surface` (#131318)
*   **Secondary Sections:** `surface-container-low` (#1b1b20)
*   **Interactive Cards:** `surface-container` (#1f1f25)
*   **Floating/Active Overlays:** `surface-container-highest` (#35343a)

### The "Glass & Glow" Rule
For premium "ELEVATE" moments (e.g., a PR notification or an active timer), use Glassmorphism. Apply `bg-white/5` with a `backdrop-blur-md` and a "Ghost Border" of `white/10`. To provide "soul," apply a subtle radial gradient behind active elements using `primary` to `primary-container` at 15% opacity to create a soft, neon "aura."

---

## 3. Typography: The Editorial Edge
We pair the technical precision of **Inter** with the aggressive, wide stance of **Space Grotesk** (Display).

*   **Display & Headlines:** Use `spaceGrotesk`. These are your "shout" moments. Use `display-lg` for daily streaks or heavy stats. The wide kerning and geometric shapes convey a sense of modern brutalism.
*   **Body & Labels:** Use `inter`. This is for high-density data. It provides the legibility required when a user is mid-workout and glancing at a moving screen.
*   **Hierarchy Tip:** Never use `headline-lg` and `body-lg` with equal visual weight. If the headline is loud, the body text should be significantly recessed using `on-surface-variant` to ensure the editorial contrast is maintained.

---

## 4. Elevation & Depth
In this system, elevation is a property of light and transparency, not shadow.

*   **Tonal Layering:** Instead of a drop shadow, lift a card by placing a `surface-container-lowest` card on top of a `surface-container-high` section. This "inverted lift" creates a sophisticated, recessed look typical of high-end hardware interfaces.
*   **Ambient Glows:** For floating Action Buttons or active state cards, use an **Ambient Glow**. Instead of a black shadow, use `primary` at 20% opacity with a `48px` blur. It should look like the component is emitting light onto the surface below.
*   **Ghost Borders:** If a boundary is required for accessibility, use the `outline_variant` at 15% opacity. It should be felt, not seen.

---

## 5. Signature Components

### Buttons
*   **Primary:** Solid `primary` gradient (from `primary` to `primary_container`). Use `rounded-full` for high-action buttons like "Start Workout."
*   **Secondary:** Glassmorphic (`bg-white/5`) with a `white/10` border.
*   **Tertiary:** Ghost style. No background, `on-surface` text with a `primary` glow on hover.

### Progress Rings & Data
*   **The Neon Pulse:** Use `tertiary` (Cyan) for utility data (time, reps) and `secondary` (Neon Pink) for heart rate/intensity.
*   **Glow States:** Active progress bars should have a `drop-shadow` filter matching their stroke color to simulate a neon tube.

### Cards & Lists
*   **Anti-Divider Rule:** Never use horizontal lines. Use `spacing.xl` (32px) to separate list items, or alternate the background subtly between `surface-container-low` and `surface-container`.
*   **Asymmetric Cards:** For featured workouts, use an image that breaks the top `2xl` boundary, creating a "pop-out" 3D effect.

### Input Fields
*   **State:** Default state is `surface-container-lowest`. On focus, the border transitions to a `primary` ghost border (20% opacity) and the label shifts to `primary` color.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use extreme scale. A `3.5rem` display metric next to a `0.75rem` label creates a premium, high-contrast look.
*   **Do** use `backdrop-blur-md` on all navigation bars to allow the neon content to bleed through as the user scrolls.
*   **Do** use "Breathing Room." Whitespace in this system is a luxury; don't crowd the metrics.

### Don't:
*   **Don't** use solid `#000000` for backgrounds. It kills the depth. Use the specified `surface` (#131318).
*   **Don't** use 100% opaque borders. They make the UI look like a legacy "template."
*   **Don't** use standard Material shadows. Shadows must be tinted with the `primary` or `on-surface` color to maintain the "Kinetic Pulse" atmosphere.