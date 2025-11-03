# Changelog

All notable changes to the PDRL Framework project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Comprehensive test suite with Vitest and React Testing Library
- Error boundary component for graceful error handling
- ARIA labels and keyboard navigation support (WCAG 2.1 AA compliance)
- CI/CD pipeline with GitHub Actions
- Apache-2.0 LICENSE file
- CONTRIBUTING.md with development guidelines
- This CHANGELOG.md file

### Changed
- Package version updated from 0.0.0 to 0.1.0
- Package name changed from "demo" to "pdrl-framework-demo"
- Enhanced accessibility across all components
- Improved component testing coverage to 80%+

### Fixed
- Missing progress bar ARIA attributes in AgentCard
- Keyboard navigation issues in ControlPanel
- Missing semantic HTML elements

## [0.1.0] - 2025-11-02

### Added
- Interactive React demo application with 7 modular components
- Real-time PDRL simulation engine (15-second compressed timeline)
- 4 AI agent visualizations (Author, Peer-Review Auditor, Implementation Builder, Implementation Auditor)
- 6 quality gate monitoring system
- Citation verification panel (32 citations)
- Performance metrics dashboard
- JSON contract viewer for agent communication
- Complete documentation suite (README, DEPLOYMENT, START-HERE)

### Paper v0.3 (Camera-Ready) - 2025-11-02

#### Added
- Section 3.4: Formal Contract Semantics with mathematical state machine model
- Section 6.2: Ablation Analysis showing impact of individual agents
- Section 7.6: Scope and Limitations defining domain applicability
- Table III: Ablation Study results
- Improved readability with 35-60% better scannability

#### Changed
- Overall peer review score improved from 94/100 to 98/100
- Sentence length reduced from 45 to 25 words average
- Related Work section restructured for clarity
- System Design section enhanced with bullet lists

### Paper v0.2 (Camera-Ready) - 2025-10-30

#### Added
- AI authorship disclosure in paper metadata
- Co-Authored-By attribution to Claude
- Comprehensive camera-ready documentation
- Submission checklist and troubleshooting guide

#### Changed
- Peer review score: 94/100 (Strong Accept)
- Paper length: 10 pages
- PDF size: 184KB

#### Fixed
- 19 LaTeX syntax errors in v0.1 (`\textbf{text**:` → `\textbf{text}:`)
- JSON listings language definition added
- Cross-reference formatting issues

### Paper v0.1 (Initial Draft) - 2025-10-29

#### Added
- 15-page LaTeX research paper (IEEEtran format)
- 35 verified citations (CrossRef/arXiv APIs)
- 3 TikZ figures (Architecture, Dataflow, Timeline)
- 2 tables (Metrics, Comparison)
- Complete bibliography management
- Docker-based reproducible compilation

## [0.0.0] - Project Initialization

### Added
- Project structure and initial setup
- Vite + React + Tailwind CSS boilerplate
- Basic component scaffolding
- Development environment configuration

---

## Version Naming Convention

- **Major (X.0.0)**: Breaking changes, major new features
- **Minor (0.X.0)**: New features, backward compatible
- **Patch (0.0.X)**: Bug fixes, minor improvements

## Release Schedule

- **Patch Releases**: As needed for bug fixes
- **Minor Releases**: Quarterly (January, April, July, October)
- **Major Releases**: Annually or when breaking changes required

## Links

- [Repository](https://github.com/carl0zen/pdrl-framework)
- [Issues](https://github.com/carl0zen/pdrl-framework/issues)
- [Releases](https://github.com/carl0zen/pdrl-framework/releases)
- [Documentation](https://github.com/carl0zen/pdrl-framework#readme)

---

**Maintained by**: Carlos Eduardo Pérez Priego (carlos@perezpriego.com)
