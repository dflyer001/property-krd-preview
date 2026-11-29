# PROPERTY.KRD — Editorial property-index redesign

A self-contained, read-only static preview. Run `python3 -m http.server 4175` from this directory and open http://localhost:4175/ . Deployable to GitHub Pages. It does not include admin pages or accept customer data.

**DATA INTEGRITY:** all 12 records are sourced from the previous research data. Prices are observed asking prices, not confirmed sales prices. Properties are not verified available or licensed for publication. The research index should remain `noindex` and should not be marketed as a fully live brokerage until verification.

**IMAGES:** Local JPEGs in assets/ are illustrative editorial interior/exterior images from Unsplash, not the listed apartments. Never represent them as actual property photos. Keep 'Editorial image' captions visible. Replace with rights-cleared actual apartment images before launch. Credits and image source references in `assets/PHOTO_CREDITS.md`.

**DESIGN:** original PROPERTY.KRD editorial design inspired by premium multi-seller property portals, rather than a reproduction of JamesEdition's copyrighted assets or branding. Full responsive layout, functional filters/favourites, read-only property-detail pages, 3 language UI labels with RTL for Sorani and Arabic.
