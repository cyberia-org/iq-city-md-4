# COCOMO II.2000 & COCOMO 81 Engineering Report — `MD4 (IQ City)`

- **Repository:** https://github.com/cyberia-org/iq-city-md-4
- **Web Report (GitHub Pages):** https://cyberia-org.github.io/iq-city-md-4/cocomo.html
- **Reference: [Google Maps listing](https://maps.app.goo.gl/qnhPsbDBAJ73W3dP9?g_st=ac).**************
- **Model:** COCOMO II.2000 Post-Architecture (Nominal, Classical Calibrated, AI-Tools Calibrated) & Basic COCOMO 81
- **Exchange Rate:** `85 INR = 1 USD` (loaded annual rate `$11,257.20/PM`, `152 hrs/PM`)
- **Excluded From SLOC:** `.git/`, `target/`, `pkg/`, `Cargo.lock`, `COCOMO-2000-REPORT.md`, `web/cocomo.html`, binary assets

---

## 1. Source Lines of Code (SLOC) Breakdown

| Component / Language | Files | Total Lines | Blank | Comments | SLOC |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Web Frontend (`web/`) | 3 | 203 | 11 | 2 | **190** |
| Rust (`crates/*`) | 4 | 205 | 22 | 5 | **178** |
| Manifests, CI & Scripts | 3 | 66 | 6 | 0 | **60** |
| Markdown Docs | 5 | 67 | 15 | 0 | **52** |
| Other Config | 2 | 25 | 4 | 0 | **21** |
| **Code, Configs & Build Subtotal** | **10** | — | — | — | **428** |
| **All Tracked Text Total** | **17** | — | — | — | **501** |

---

## 2. COCOMO II.2000 & COCOMO 81 Estimates (USD & INR)

### A. Code, Configs & Build Only ($K = 0.428$)

| Model | $K$ | Effort $E$ (PM) | Hours (@152h) | Schedule $T$ (mo) | Team $P$ | Est. Cost (USD) | Est. Cost (INR) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Basic COCOMO 81 — Organic | 0.428 | 0.98 | 149.6 | 2.49 | 0.40 | **$11,083** | **9,42,056** |
| Basic COCOMO 81 — Semi-Detached | 0.428 | 1.16 | 176.3 | 2.63 | 0.44 | **$13,055** | **11,09,654** |
| COCOMO II.2000 — Nominal | 0.428 | 1.16 | 175.7 | 3.84 | 0.30 | **$13,016** | **11,06,357** |
| COCOMO II.2000 — Classical Calibrated | 0.428 | 0.57 | 86.9 | 3.10 | 0.18 | **$6,433** | **5,46,780** |
| COCOMO II.2000 — AI-Tools Calibrated | 0.428 | 0.27 | 40.6 | 2.50 | 0.11 | **$3,006** | **2,55,549** |

### B. All Tracked Text ($K = 0.501$)

| Model | $K$ | Effort $E$ (PM) | Hours (@152h) | Schedule $T$ (mo) | Team $P$ | Est. Cost (USD) | Est. Cost (INR) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Basic COCOMO 81 — Organic | 0.501 | 1.16 | 176.6 | 2.65 | 0.44 | **$13,076** | **11,11,451** |
| Basic COCOMO 81 — Semi-Detached | 0.501 | 1.38 | 210.3 | 2.80 | 0.49 | **$15,573** | **13,23,698** |
| COCOMO II.2000 — Nominal | 0.501 | 1.37 | 209.0 | 4.06 | 0.34 | **$15,477** | **13,15,553** |
| COCOMO II.2000 — Classical Calibrated | 0.501 | 0.67 | 102.1 | 3.25 | 0.21 | **$7,560** | **6,42,624** |
| COCOMO II.2000 — AI-Tools Calibrated | 0.501 | 0.31 | 47.2 | 2.61 | 0.12 | **$3,498** | **2,97,360** |

---

## 3. Executive Summary

| Key Metric | Code & Configs Only | All Tracked Text |
| :--- | ---: | ---: |
| **Codebase Size** | **428 SLOC** (`10` files) | **501 SLOC** (`17` files) |
| **COCOMO II.2000 — Nominal** | **1.16 PM** · 3.84 mo · **$13,016** (`11,06,357 INR`) | 1.37 PM · 4.06 mo · **$15,477** (`13,15,553 INR`) |
| **COCOMO II.2000 — Classical Calibrated** | **0.57 PM** · 3.10 mo · **$6,433** (`5,46,780 INR`) | 0.67 PM · 3.25 mo · **$7,560** (`6,42,624 INR`) |
| **COCOMO II.2000 — AI-Tools Calibrated** | **0.27 PM** · 2.50 mo · **$3,006** (`2,55,549 INR`) | 0.31 PM · 2.61 mo · **$3,498** (`2,97,360 INR`) |

<!-- BEGIN_BRAIN_DATA_ADDENDUM -->

---

## Antigravity Brain Data & AI Session Telemetry (`COCOMO II.2000 AI-Tools Calibrated Addendum`)

> Measured from `/home/userland/.gemini/antigravity-cli/brain` across **5** attributed AI session(s) and enriched via `gh` for `cyberia-org/iq-city-md-4`.

| Metric | Value |
| :--- | ---: |
| **GitHub Repository (`gh`)** | [`cyberia-org/iq-city-md-4`](https://github.com/cyberia-org/iq-city-md-4) (Public, `37 KB` on GitHub) |
| **Primary Language (`gh`)** | `HTML` |
| **Attributed AI Sessions** | **5** |
| **Deduplicated Brain Data** | **0.20 MB** (`200.3 KB`) |
| **Raw Brain On-Disk Footprint** | 0.44 MB (`448.2 KB`) |
| **Estimated AI Tokens (`chars / 4`)** | **9,539** tokens |
| **Recorded Tool Calls** | 0 |
| **Brain Density (`KB / Code SLOC`)** | `0.47 KB/SLOC` (`22.3 tokens/SLOC`) |
| **Brain-to-GitHub Repo Size Ratio** | `5.41x` |
| **COCOMO II.2000 AI-Tools Calibrated Cost** | **$3,006** (`2,55,549 INR`, `0.27 PM`) |
| **Brain-Weighted Pro LLM Allocation (0.23% share)** | **$1** (`69 INR`) |

### Brain Data Category Breakdown (Deduplicated)

| Brain Category | Size (KB) | Size (MB) | Share |
| :--- | ---: | ---: | ---: |
| Transcripts (`transcript_full.jsonl`) | 71.6 KB | 0.07 MB | 35.7% |
| Steps, Tasks & Messages | 26.2 KB | 0.03 MB | 13.1% |
| Scratch Scripts (`scratch/`) | 37.7 KB | 0.04 MB | 18.8% |
| Artifacts & Media (`.md`, `.png`, `.jpg`) | 64.8 KB | 0.06 MB | 32.4% |

<!-- END_BRAIN_DATA_ADDENDUM -->
