# Changelog

## v0.1.0 — 2026-12-04

### Added
- Home page (`src/App.jsx`): header with navigation, hero, featured dishes, menu, reservation call-to-action and footer.
- Menu search, category filter (Starters, Mains, Desserts, Drinks) and sort by featured, price or name, with an empty state when no dishes match.

### Fixed
- Home route in `src/main.jsx` now renders `App`; it previously rendered a placeholder `<div>home</div>` and ignored `App` entirely, so the site showed nothing.
- Added the missing `src/App.jsx`, which `src/main.jsx` imported but did not exist.

### Changed
- README corrected to the real stack (React 18 + Vite + React Router) and documents the new menu features and setup.
