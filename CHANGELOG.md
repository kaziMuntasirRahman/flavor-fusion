# Changelog

## v0.3.0 — 2026-12-26

### Added
- Maximum-price filter on the menu (any price, up to $5, $10 or $15), a result count and a clear-filters button that resets search, category and price.
- Dish cards now show how many of that dish are already in the order ("Add Another (n in order)"), and each order line has a Remove button.

## v0.2.0 — 2026-12-14

### Added
- Order list: "Add to Order" button on every dish card (featured and menu), with the order saved in localStorage so it survives a reload.
- Your Order section with quantity + / - controls (dropping to zero removes the dish), per-dish subtotal, order total, clear-order button and an empty state; the header shows the item count.

## v0.1.0 — 2026-12-04

### Added
- Home page (`src/App.jsx`): header with navigation, hero, featured dishes, menu, reservation call-to-action and footer.
- Menu search, category filter (Starters, Mains, Desserts, Drinks) and sort by featured, price or name, with an empty state when no dishes match.

### Fixed
- Home route in `src/main.jsx` now renders `App`; it previously rendered a placeholder `<div>home</div>` and ignored `App` entirely, so the site showed nothing.
- Added the missing `src/App.jsx`, which `src/main.jsx` imported but did not exist.

### Changed
- README corrected to the real stack (React 18 + Vite + React Router) and documents the new menu features and setup.
