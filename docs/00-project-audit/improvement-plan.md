# Staged Improvement Plan: MarketPulse

**Status: APPROVED** — Approved by the owner (autonomous mode), 2026-12-30 (`START_HERE_PROMPT.md`, Engineering Framework Section 45.3).

Incremental remediation preserving all existing MarketPulse screens, theme palette (`#080C14`, `#35E89A`), and Expo Router navigation.

## Stage 1 — Hygiene, Formatting, Lint & Secret-Scan CI (`chore/gates-stage-1-lint-format-ci`)

- Addresses: `BL-SEC-001`, `BL-SEC-002`, part of `MP-QA-001`.
- Add `reports/` to `.gitignore`, add `SECURITY.md` and `.github/dependabot.yml`.
- Add `.github/workflows/ci.yml` with `framework-version` check and `secret-scan` pinned to `2bd3b607730c57b8f0ea5c0449b21aeb14f93850`.
- Install ESLint (`eslint-config-expo`) and Prettier; configure `eslint.config.js`, `.prettierrc.json`, `.prettierignore`, and npm scripts (`format:check`, `format`, `lint`, `typecheck`).
- Format and fix lint issues across all application source files.

## Stage 2 — Requirements & Engineering Profile (`chore/gates-stage-2-requirements-profile`)

- Addresses: `BL-REQ-001`.
- Check `standards.py coverage --profile production-saas` (default for customer-facing products).
- Create and validate `docs/requirements.yml` (`FR-001`–`FR-006`, `NFR-001`, `SEC-001`–`SEC-003`).

## Stage 3 — Security Upgrade & Stack CI Gates (`chore/gates-stage-3-stack-ci-and-upgrade`)

- Addresses: `MP-SEC-001`, remainder of `MP-QA-001`.
- Upgrade to Expo SDK 58 (`expo@^58.0.0` + `expo install --fix`) and run `npm audit fix` (never `--force`) to eliminate `cross-spawn` (critical), `node-forge`, `ws`, `zod`, and `expo-router@57` → `query-string` → `decode-uri-component` (high). Fall back to non-major fixes + pending owner Section 38 exception record only if Expo 58 fails verification.
- Add full `quality-gates` job from `engineering-framework/templates/github/workflows/node-ci.yml` to `.github/workflows/ci.yml`.
- Add `audit`, `sbom`, and `test` scripts producing `reports/npm-audit.json`, `reports/sbom.cdx.json`, `reports/junit.xml`, and `reports/lcov.info`.
- Check Semgrep installation locally; document honestly if native Windows blocks it.

## Stage 4 — Delivery Plan Execution (`docs/plan.yml`)

- Addresses: `MP-ARCH-001`, `MP-ARCH-002`, `MP-SEC-002`, `MP-QA-001`.
- `T-001`: Extract typed `src/data/market-data.ts`, `src/lib/market-logic.ts`, `src/lib/security.ts`, and `src/lib/navigation.ts`; wire all 5 tabs (`Home`, `Markets`, `Search`, `Watchlist`, `More`), web tab bar, and `ExternalLink`.
- `T-002`: Add unit and security tests tagged with requirement IDs and `[evidence:unit_test]` / `[evidence:security_test]`, reaching >= 90% line coverage.
- `T-003`: Run all local gates, `evidence_manifest.py`, and `traceability.py --strict` to verify every runnable requirement.

## Stage 5 — Security Review & Release Readiness

- Addresses: `MP-DOCS-001`, `MP-OPS-001` (report as blocked pending GitHub remote / `gh auth login`).
- Complete `docs/security-review.md` and fix any findings.
- Add `CHANGELOG.md` (`## [1.0.0]`) and generate `docs/releases/1.0.0-readiness.md` via `release.py check`.
