# PDRL Demo - Quick Start Guide

Get the PDRL Framework demo running in under 2 minutes!

## Prerequisites

- Node.js 18+ installed ([Download](https://nodejs.org/))
- A modern web browser (Chrome, Firefox, Safari, or Edge)

## Installation & Run (3 Commands)

```bash
# 1. Navigate to demo directory
cd /Users/przpgo/code/pdrl-framework/demo

# 2. Install dependencies (first time only)
npm install

# 3. Start the development server
npm run dev
```

## Open in Browser

The terminal will show a URL like:

```
  ➜  Local:   http://localhost:5173/
```

Click the URL or paste it into your browser.

## Using the Demo

1. **Click "Start Demo"** - The simulation begins automatically
2. **Watch the magic** - Observe 4 AI agents working through 5 stages
3. **Monitor progress** - See quality gates passing and citations verifying
4. **View results** - Final metrics appear after ~15 seconds
5. **Reset & replay** - Click "Reset" to run the demo again

## What You'll See

### Pipeline Visualization (Top)
- 5 stages flowing left-to-right
- Current stage highlighted in blue
- Completed stages show green checkmarks

### Agent Cards (Left)
- 4 AI agents with real-time status
- Progress bars during execution
- Output previews when complete

### Quality Gates (Right)
- 6 automated quality checks
- Pass/fail indicators with scores
- Real-time updates

### Citation Panel (Right)
- 5 sample citations being verified
- DOI/ArXiv validation
- 32/32 citations tracked

### Metrics Dashboard (Right)
- Time elapsed counter
- Citations verified (100%)
- Quality gates passed (6/6)
- Final score (92/100)

## Controls

| Button | Action |
|--------|--------|
| **Start Demo** | Begin the simulation |
| **Pause** | Pause execution (appears during run) |
| **Resume** | Continue from pause |
| **Reset** | Clear and restart from beginning |

## Demo Scenario

The pre-configured demo generates a research paper on:

**Topic**: "Machine Learning Reproducibility"

**Outputs**:
- Research plan with 30 references
- 12-page LaTeX paper with 3 figures
- Peer review audit (92/100 score)
- 500 lines of Python code
- Security and reproducibility validation

**Time**: 15 seconds (represents 28 days of work)

## Troubleshooting

### Port already in use?
```bash
# Kill the process on port 5173
lsof -ti:5173 | xargs kill -9

# Or specify a different port
npm run dev -- --port 3000
```

### Dependencies won't install?
```bash
# Clear npm cache
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Page won't load?
- Check browser console for errors (F12 or Cmd+Option+I)
- Try a different browser
- Clear browser cache (Cmd+Shift+R or Ctrl+Shift+R)

### Styling looks broken?
```bash
# Rebuild Tailwind CSS
npm run build
```

## Building for Production

To create an optimized production build:

```bash
npm run build
```

Output will be in the `dist/` folder ready for deployment.

Preview the production build:

```bash
npm run preview
```

## Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Review [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) for technical details
- Customize the demo by editing files in `/src/data/`
- Deploy to Vercel, Netlify, or your preferred hosting

## Need Help?

- Check the [README.md](./README.md) for comprehensive documentation
- Review code comments in `/src/` for implementation details
- Open an issue in the PDRL Framework repository

## Demo Flow Diagram

```
Start Demo
    ↓
Stage 1: Planning (3s)
    → Author generates research plan
    → Gate 1: Plan Approval ✓
    ↓
Stage 2: Paper Draft (4s)
    → Author writes LaTeX paper
    → Gate 2: Citation Verification ✓ (32/32)
    ↓
Stage 3: Peer Review (3s)
    → Auditor evaluates paper
    → Gate 3: Peer Review Score ✓ (92/100)
    ↓
Stage 4: Implementation (3s)
    → Builder generates code
    → Gate 4: Code Quality ✓ (88/100)
    ↓
Stage 5: Validation (2s)
    → Auditor validates artifacts
    → Gate 5: Reproducibility ✓ (98/100)
    → Gate 6: Artifact Availability ✓ (100/100)
    ↓
Demo Complete! 🎉
    → Final Score: 92/100
    → Time Saved: 60%
```

---

**Estimated Time to First Run**: < 2 minutes

**Demo Duration**: 15 seconds

**System Requirements**: Modern browser + Node.js 18+

**Status**: Production Ready ✅
