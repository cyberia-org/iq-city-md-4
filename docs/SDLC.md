# SDLC: MD4 (IQ City)

Model: Iterative Agile delivery within structured engineering phases.

| Phase | Activities | Output |
|---|---|---|
| Requirements | Extract Maps listing details, define Rust + WASM + GitHub Pages scope | [SDD](SDD.md) |
| Design | Core/WASM/web split, data sources, slate & indigo UI | [SDD](SDD.md), [GDD](GDD.md) |
| Implementation | `md4-core` with TDD, `md4-wasm` bindings, static `web/` | `crates/`, `web/` |
| Testing | `cargo fmt`, `cargo clippy`, `cargo test`, `wasm32` check, headless Chromium verification | CI results |
| Deployment | GitHub Actions `wasm-pack` build + publish to `gh-pages` | Live site |
| Maintenance | Add verified resident notices and block updates | [Agile Sprints](AGILE-SPRINTS.md) |
