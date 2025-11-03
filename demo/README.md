# PDRL Framework Demo

An interactive web-based demonstration of the PDRL (Plan-Do-Review-Loop) methodology framework for AI-assisted research with multi-agent orchestration.

![PDRL Demo Screenshot](https://via.placeholder.com/1200x600/3B82F6/FFFFFF?text=PDRL+Framework+Demo)

## Overview

The PDRL Framework coordinates 4 core AI agents to execute reproducible research workflows with automated quality gates and citation verification. This demo simulates a complete research pipeline - from initial planning to final artifact delivery - compressed into a 15-second interactive visualization.

### Key Features

- **Interactive Pipeline Visualization**: Watch the Plan → Do → Review → Loop cycle in action
- **4 AI Agent Cards**: Monitor Author, Peer-Review Auditor, Implementation Builder, and Implementation Auditor in real-time
- **6 Quality Gates**: See automated quality checks with pass/fail indicators and scores
- **Real-time Citation Verification**: Watch 32 citations verified via DOI/ArXiv APIs
- **Performance Metrics Dashboard**: Track time saved, quality scores, and gate pass rates
- **JSON Contract Viewer**: Inspect agent communication and data handoffs
- **Pause/Resume/Reset Controls**: Full simulation control for presentations

## Quick Start

### Prerequisites

- Node.js 18+ and npm installed
- Modern web browser (Chrome, Firefox, Safari, or Edge)

### Installation

1. Navigate to the demo directory:
```bash
cd /Users/przpgo/code/pdrl-framework/demo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to the URL shown (typically `http://localhost:5173`)

5. Click **"Start Demo"** to begin the simulation

### Building for Production

```bash
npm run build
npm run preview  # Preview the production build
```

## Architecture

### Component Structure

```
src/
├── components/
│   ├── AgentCard.jsx           # Individual agent status display
│   ├── CitationPanel.jsx       # Citation verification interface
│   ├── ControlPanel.jsx        # Start/Pause/Reset controls
│   ├── JSONContractViewer.jsx  # Agent communication viewer
│   ├── MetricsDashboard.jsx    # Performance metrics display
│   ├── Pipeline.jsx            # Main workflow visualization
│   └── QualityGate.jsx         # Quality gate indicators
├── data/
│   ├── agentInfo.js            # Agent metadata and configurations
│   └── demoScenario.js         # Pre-scripted demo workflow
├── utils/
│   └── simulator.js            # Simulation orchestration engine
├── App.jsx                     # Main application component
├── App.css                     # Custom styles
└── main.jsx                    # Application entry point
```

### Technology Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect, useRef)
- **Build Tool**: Vite for fast development and optimized builds

### Data Flow

1. User clicks "Start Demo"
2. `PDRLSimulator` loads pre-configured scenario
3. Simulator steps through 5 stages:
   - **Stage 1 (Planning)**: Author generates research plan → Gate 1 validates
   - **Stage 2 (Paper Draft)**: Author creates LaTeX paper → Gate 2 verifies citations
   - **Stage 3 (Peer Review)**: Auditor scores paper → Gate 3 checks quality threshold
   - **Stage 4 (Implementation)**: Builder generates code → Gate 4 validates quality
   - **Stage 5 (Validation)**: Auditor confirms reproducibility → Gates 5-6 pass
4. Real-time UI updates via event callbacks
5. Final metrics displayed on completion

## Demo Scenario

The built-in demo simulates generating a research paper on **"Machine Learning Reproducibility"**:

### Stage Breakdown

| Stage | Agent | Duration | Output | Quality Gate |
|-------|-------|----------|--------|--------------|
| 1. Planning | Author | 3s | Research plan with 30 verified references | Plan Approval (92/100) |
| 2. Paper Draft | Author | 4s | 12-page LaTeX paper, 3 figures, 32 citations | Citation Verification (100%) |
| 3. Peer Review | Peer-Review Auditor | 3s | Audit report with rubric scores | Peer Review Score (92/100) |
| 4. Implementation | Implementation Builder | 3s | 500 LOC Python code, 85% test coverage | Code Quality (88/100) |
| 5. Validation | Implementation Auditor | 2s | Security audit, reproducibility confirmation | Reproducibility (98/100) + Artifact Availability (100/100) |

**Total Simulation Time**: 15 seconds (represents 28 days of work)

**Time Saved vs Manual**: 60% (4.2 weeks vs 12 weeks)

## Customization Guide

### Creating Custom Scenarios

Edit `/src/data/demoScenario.js` to create your own research scenarios:

```javascript
export const customScenario = {
  topic: "Your Research Topic",
  targetVenue: "Conference Name",
  totalDuration: 20000, // 20 seconds
};

export const stages = [
  {
    id: 1,
    name: "Custom Stage Name",
    agent: "author",
    duration: 4000,
    input: { /* your input data */ },
    output: { /* expected output structure */ },
    gate: {
      id: 1,
      name: "Custom Gate",
      criteria: ["Criterion 1", "Criterion 2"],
      threshold: 85,
      score: 90,
      status: "pass"
    }
  },
  // Add more stages...
];
```

### Modifying Agent Behavior

Edit `/src/data/agentInfo.js` to customize agent properties:

```javascript
export const agents = {
  custom_agent: {
    id: "custom_agent",
    name: "Custom Agent Name",
    role: "Agent Role Description",
    color: "#HEX_COLOR",
    responsibilities: ["Task 1", "Task 2", "Task 3"],
    avatar: "🤖"
  }
};
```

### Adjusting Simulation Timing

Modify stage durations in `demoScenario.js` or adjust the simulation engine in `/src/utils/simulator.js`:

```javascript
// Speed up simulation (2x faster)
const stepDuration = stage.duration / progressSteps / 2;

// Add delays between stages
await delay(1000); // 1 second pause
```

## Component API Reference

### AgentCard

```jsx
<AgentCard
  agentId="author"           // Agent identifier
  status="active"            // 'idle' | 'active' | 'completed'
  progress={75}              // 0-100 progress percentage
  currentTask="Task name"    // Current task description
  output={outputObject}      // Agent output data
/>
```

### QualityGate

```jsx
<QualityGate
  gate={gateObject}          // Gate configuration
  status="pass"              // 'pending' | 'checking' | 'pass' | 'fail'
  score={92}                 // 0-100 quality score
  expanded={false}           // Show/hide criteria details
/>
```

### CitationPanel

```jsx
<CitationPanel
  citations={citationArray}  // Array of citation objects
  totalCitations={32}        // Total citation count
  isActive={true}            // Whether actively verifying
/>
```

## Performance Optimization

The demo is optimized for smooth performance:

- **CSS Animations**: Hardware-accelerated transforms and transitions
- **Efficient Re-renders**: React hooks with proper dependency arrays
- **Lazy State Updates**: Batched state changes for smooth UX
- **Responsive Design**: Mobile-first approach with breakpoints

## Browser Compatibility

- Chrome 90+ ✓
- Firefox 88+ ✓
- Safari 14+ ✓
- Edge 90+ ✓

## Troubleshooting

### Demo won't start
- Check browser console for errors
- Ensure all dependencies installed: `npm install`
- Clear browser cache and reload

### Styling looks broken
- Verify Tailwind CSS installed: `npm list tailwindcss`
- Check `tailwind.config.js` exists
- Rebuild: `npm run build`

### Simulation freezes
- Check browser console for JavaScript errors
- Reset the demo using the "Reset" button
- Refresh the page

## Development

### Project Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint (if configured)
```

### File Organization

- **Components**: Reusable UI components in `/src/components/`
- **Data**: Configuration and mock data in `/src/data/`
- **Utils**: Helper functions and simulation logic in `/src/utils/`
- **Styles**: CSS files in `/src/` and Tailwind config at root

### Adding New Features

1. Create component in `/src/components/`
2. Import and integrate in `App.jsx`
3. Update simulation logic in `/utils/simulator.js` if needed
4. Add data configurations in `/src/data/`

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

### GitHub Pages

```bash
npm run build
# Configure GitHub Pages to serve from dist/
```

## Future Enhancements

Potential improvements for future versions:

- [ ] Custom input mode for user-defined research topics
- [ ] Download artifacts feature (LaTeX, JSON contracts, reports)
- [ ] Tutorial/guided tour mode with tooltips
- [ ] Real backend integration with actual AI agents
- [ ] Multi-scenario selector
- [ ] Export simulation results as PDF/JSON
- [ ] Accessibility improvements (ARIA labels, keyboard nav)
- [ ] Dark mode theme toggle
- [ ] Animation speed controls
- [ ] Detailed agent logs viewer

## License

This demo is part of the PDRL Framework project. See the main repository for license information.

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request with description

## Support

For questions or issues:

- Open an issue in the main PDRL Framework repository
- Check existing documentation
- Review the code comments and examples

## Credits

**PDRL Framework Demo** - Built with React, Vite, and Tailwind CSS

**Authors**: PDRL Research Team

**Year**: 2025

---

**Note**: This demo uses simulated data and timings for demonstration purposes. Actual PDRL Framework execution times and results may vary based on research complexity, agent configuration, and computational resources.
