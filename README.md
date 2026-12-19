# MD4 (IQ City)

Landing page for **MD4** – H89M+9J7, Durgapur, West Bengal 713205.
[Google Maps](https://maps.app.goo.gl/qnhPsbDBAJ73W3dP9?g_st=ac)

Stack: Rust workspace (`md4-core` logic + tests, `md4-wasm` bindings) + static `web/`, deployed to `gh-pages` by GitHub Actions.

> Name, category, address, and plus code come from the Google Maps listing. Tower & campus guide items are **sample content** – confirm specifics with the IQ City facility office.

```bash
cargo test --workspace
wasm-pack build crates/md4-wasm --release --target web --out-dir ../../web/pkg
python3 -m http.server -d web
```

Docs: [SDD](docs/SDD.md) · [GDD](docs/GDD.md) · [SDLC](docs/SDLC.md) · [Agile Sprints](docs/AGILE-SPRINTS.md) · [COCOMO II](docs/COCOMO-2000-REPORT.md)
