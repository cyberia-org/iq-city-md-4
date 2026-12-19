# Software Design Document (SDD): MD4 (IQ City)

## 1. Purpose and Scope
A single-page, mobile-first landing page for **MD4**, located at H89M+9J7, Durgapur, West Bengal 713205.

## 2. Data Sources
| Data | Source |
|---|---|
| Name (MD4), category (Apartment building), address (H89M+9J7, Durgapur, West Bengal 713205), plus code (H89M+9J7) | Google Maps listing |
| Hero tower illustration | Inline SVG (no photos listed on Maps) |
| Tower & campus guide items | **Sample content**, confirm specifics with the facility office. |

## 3. Architecture
```
web/ (HTML+CSS+JS) --imports--> web/pkg (wasm-bindgen) --calls--> md4-wasm --uses--> md4-core
```
- **md4-core**: pure Rust, zero dependencies. Holds listing constants, `GUIDE`, `by_category`, `saved_count`, `guide_json`, and 6 unit tests.
- **md4-wasm**: thin `#[wasm_bindgen]` wrappers (`guide_json`, `saved_count`, `address`, `tower_name`) with `wasm-opt = false` for `wasm-pack` compatibility.
- **web/**: static page. `app.js` loads WASM and falls back to an embedded JS array if WASM is not built locally.
- **CI/CD**: `ci.yml` validates formatting, clippy, unit tests, and `wasm32-unknown-unknown`; `pages.yml` builds WASM via `wasm-pack` and deploys `./web` to `gh-pages`.

## 4. UI Design
Sections: hero (inline SVG tower graphic, directions CTA), tower & campus guide (category tabs, save-to-visit-notes, saved count), about, location (address, plus code, Google Maps button), and project docs.

## 5. Quality Attributes
Mobile-friendly, dark slate & indigo theme, accessible tab roles, zero third-party runtime dependencies.
