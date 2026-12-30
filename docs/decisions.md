# Decisions Log

Decisions taken under autonomous operating mode (`START_HERE_PROMPT.md`, Engineering Framework Section 45.3).

| Date | Decision | Rationale | Alternative Considered |
|---|---|---|---|
| 2026-12-30 | Save uncommitted MarketPulse UI work on `feat/save-marketpulse-ui-wip` and merge `--no-ff` into `master` (`89bfa4f`) before connecting the framework. | `scripts/connect.sh` requires a clean working tree, and existing user work must never be discarded or left uncommitted. | Stashing (rejected because branch commit preserves full audit trail and history). |
| 2026-12-30 | Use local feature/chore branches merged `--no-ff` into `master` instead of GitHub pull requests. | Repository has no `origin` remote configured and `gh` CLI is not authenticated. Re-evaluate once a GitHub remote is added. | Stopping immediately (rejected because autonomous mode says to do everything that works locally and report only truly blocked items). |
| 2026-12-30 | Connect Engineering Framework `2.10.1` (`2bd3b607730c57b8f0ea5c0449b21aeb14f93850`) with `--stack none` initially. | Existing project (Mode C) should be assessed before adding stack CI gates (`CLAUDE_CODE_SETUP_PROMPT.md`). | Connecting with `--stack node` immediately (rejected because ESLint/Prettier/tests/audit/SBOM do not exist yet). |
| 2026-12-30 | Run `agent_files.py --agents gemini` alongside `claude`. | Generate `GEMINI.md` and `.geminiignore` from `CLAUDE.md` per STEP 0 so agent rules stay synchronized across tools. | Leaving `agents` as `["claude"]` only (rejected by STEP 0 instructions). |
| 2026-12-30 | Use a temporary `python3` shim in `%TEMP%\py3shim` when invoking unmodified framework bash scripts on Windows. | Windows Store stub intercepts `python3`, while `python` is Python 3.14.0 with `pyyaml` and `jsonschema`. Never edit `engineering-framework/`. | Editing framework scripts (strictly forbidden). |
