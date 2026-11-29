# WEB07 — PROPERTY.KRD navigation and feature restoration

Date: 2026-11-29
Destination: GitHub Pages read-only research preview
Repository: dflyer001/property-krd-preview
Production domain: property.krd NOT changed.

## Purpose
The editorial redesign reduced navigation and removed key collection workflows. WEB07 restores property-aggregator interactions without removing the photographic premium design.

## Delivered
- Desktop navigation: Properties, Cities dropdown (Erbil, Sulaymaniyah, Duhok), Developments, Map search, Financing, Area guides, More.
- Mobile navigation: functional hamburger drawer with destinations, backdrop and Escape-to-close.
- Extra navigation: Saved searches, For professionals, rentals research explanation, full footer destinations.
- Extended search: minimum asking price, minimum reported area and minimum bathrooms; original keyword, city, bedrooms, max-price and sorting remain.
- Save search: local browser storage, open, delete; no server transmission.
- Compare: select up to three research observations and compare source data on a separate page.
- Development directory: group research listings by published development name.
- City map: embedded OpenStreetMap at city level only; no exact property pins asserted.
- Financing: price minus initial cash subtraction (not a mortgage quote).
- Area guides: sourced observation counts, no unsupported market averages.
- Professionals: informational workflow only; no lead collection.
- Apartment detail: labelled editorial image lightbox and original source links.
- English, Sorani and Arabic UI labels for major navigation, RTL mobile menu.
- Inline SVG favicon and active navigation state.
- Robots noindex,nofollow remains.
- No contact forms, affiliate redirects with personal data, bookings or financial transactions activated.

## Testing
- JavaScript syntax checks: passed
- JSON data validation: passed
- Browser scenarios: 23/23 passed
- Browser errors: 0
- Desktop dropdown, mobile toggle and Escape: passed
- Arabic mobile 390px horizontal overflow: none
- Filtering, saved searches, map, balance calculator, compare and gallery: passed
- No existing property data overwritten.

## Limitations
12 records are sourced research observations, not independently verified available inventory.
Images are licensed illustrative/editorial architecture photographs, not images of the particular apartments.
The prototype has no authenticated agent accounts or production lead intake. Those require permissions, privacy review and a proper backend.
Production host 65.108.87.202 was not accessed or modified; property.krd DNS and HTTPS were not changed.
