# THALASSA — UX refinement notes

## Implemented in this revision
- Rebuilt the responsive header behavior for tablet/mobile widths: desktop navigation is replaced with a visible three-line menu control and an animated, scrollable dropdown panel.
- Added accessible menu state (`aria-expanded`, `aria-controls`), close-on-navigation, and Escape-key close behavior.
- Replaced the mismatched before/after portrait sources with one identical source and crop on both layers; the comparison now communicates the difference through restrained finishing/color treatment.
- Added a timed testimonial rotation while retaining direct dot navigation.
- Added a staged hero entrance and staggered intro-copy reveal.
- Added a slowly moving boutique ambient background and a subtle moving light sweep.
- Standardized rounded corners across image frames, cards, modal surfaces, and content panels.
- Rebalanced product-card heights, image proportions, spacing, and typography for narrow screens.

## Validation
- ZIP archive integrity is checked after packaging.
- A local TypeScript/Next build could not be completed in this environment because dependency installation timed out. Run `npm install` and `npm run build` in a network-enabled Node.js environment before deployment.
