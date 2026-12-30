# Existing-Project Baseline: MarketPulse

**Status: APPROVED** — Approved by the owner (autonomous mode), 2026-12-30 (`START_HERE_PROMPT.md`, Engineering Framework Section 45.3; recorded in `docs/decisions.md`).

- **Detected mode:** **C — Partially built** (heuristic confirmed: `create-expo` SDK 57 skeleton extended with custom MarketPulse Home, Search, Markets, Watchlist, More screens and custom 5-tab bar).
- **Framework version:** `2.10.1` (`2bd3b607730c57b8f0ea5c0449b21aeb14f93850`).
- **Assessment date:** 2026-12-30 at commit `2216eb0`.

## Scope Note (`discover.py` vs Application Code)

`scripts/discover.py` scans the entire repository tree, including the vendored `engineering-framework/` subtree (which accounts for the 12,681 Python lines, Java/Shell examples, and 38 test files reported by `discover.py`). MarketPulse's own application codebase contains:

- `src/`: **23 files** (21 `.ts`/`.tsx` files, **1,859 lines**, plus CSS).
- `tests/` or `test/`: **0 test files** (application tests are not yet implemented).
- `scripts/reset-project.js`: 1 Expo starter utility script.
- `package.json`: 25 runtime dependencies, 2 dev dependencies (`@types/react`, `typescript`).

## Measured Baseline Checks

| Check                    | Command                                                   | Result                                                                   |
| ------------------------ | --------------------------------------------------------- | ------------------------------------------------------------------------ |
| Framework version        | `python engineering-framework/scripts/framework_check.py` | **PASS** (`2.10.1` at `2bd3b607730c57b8f0ea5c0449b21aeb14f93850`)        |
| Type check               | `npx tsc --noEmit`                                        | **PASS** (exit 0)                                                        |
| Lint                     | `npm run lint` (`expo lint`)                              | **Unable to verify** — ESLint and `eslint-config-expo` are not installed |
| Format check             | `prettier --check .`                                      | **Unable to verify** — Prettier is not installed                         |
| Unit / integration tests | none configured                                           | **Not implemented** (0 application tests)                                |
| Code coverage            | none configured                                           | **Unable to verify**                                                     |
| Dependency audit         | `npm audit --omit=dev --json`                             | **FAIL** — 18 vulnerabilities (1 critical, 7 high, 10 moderate)          |
| SAST                     | Semgrep                                                   | **Unable to verify** — not installed locally; CI job not yet configured  |
| SBOM                     | `npm sbom`                                                | **Unable to verify** — script not yet configured                         |
| Secret scan              | Gitleaks (CI)                                             | **Unable to verify** — `.github/workflows/ci.yml` not yet added          |

## Area Assessment

| Area                        | Rating          | Evidence                                                                                                                                                                                                                               |
| --------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Architecture & code quality | Partial         | Clean Expo Router file-based structure, strict `tsconfig.json`, `tsc --noEmit` passes; however market data is hardcoded inside components, 3 tab screens are placeholders, and `app-tabs.web.tsx` diverges from native `app-tabs.tsx`. |
| Tests & coverage            | Not implemented | 0 application test files; no test runner or coverage reporting.                                                                                                                                                                        |
| Requirements & traceability | Not implemented | No `docs/requirements.yml` or `docs/plan.yml` (baseline finding `BL-REQ-001`).                                                                                                                                                         |
| CI gates                    | Partial         | `framework-update.yml` and `merge-authority.yml` installed; no `ci.yml` with secret-scan or Node quality gates.                                                                                                                        |
| Security & supply chain     | Not implemented | 1 critical + 7 high production vulnerabilities in `package-lock.json`; no `SECURITY.md` (`BL-SEC-002`); no `.github/dependabot.yml` (`BL-SEC-001`); `ExternalLink` does not validate URL schemes.                                      |
| Documentation               | Compliant       | `README.md`, `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `docs/decisions.md` present; `CHANGELOG.md` missing.                                                                                                                               |
| AI / LLM                    | Not applicable  | No AI SDK dependencies present.                                                                                                                                                                                                        |
| Framework adoption          | Compliant       | Connected at `2.10.1`, autonomous mode configured, 9 skills installed.                                                                                                                                                                 |

## Detailed Findings & Roadmap

- Findings register: [findings.md](./findings.md)
- Staged improvement plan: [improvement-plan.md](./improvement-plan.md)
