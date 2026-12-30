# Security Policy

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead, report suspected vulnerabilities privately to the repository owner via GitHub Security Advisories (**Security -> Advisories -> Report a vulnerability**) once hosted on GitHub, or contact the maintainer directly.

Please include:

- Affected file, screen, or dependency version.
- Steps to reproduce or proof of concept.
- Potential impact and any suggested remediation.

## Supported Versions

| Version | Supported |
| ------- | --------- |
| `1.0.x` | Yes       |

## Scope

MarketPulse is a client-side Expo/React Native market tracker application. Security controls focus on dependency hygiene (`npm audit`), static analysis (Semgrep), secret scanning (Gitleaks), search input sanitization, and external URL scheme validation.
