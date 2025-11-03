/**
 * Agent configuration and metadata
 */

export const agents = {
  author: {
    id: "author",
    name: "Author Agent",
    role: "Research Paper Generation",
    color: "#3B82F6", // Blue
    responsibilities: [
      "Generate research plans with verified references",
      "Draft complete LaTeX papers with figures and tables",
      "Iterate based on peer review feedback",
      "Maintain citation quality and academic standards"
    ],
    avatar: "✍️"
  },
  peer_review_auditor: {
    id: "peer_review_auditor",
    name: "Peer-Review Auditor",
    role: "Quality Assurance & Review",
    color: "#9333EA", // Purple
    responsibilities: [
      "Evaluate paper quality using academic rubrics",
      "Verify citation accuracy and completeness",
      "Assess novelty, soundness, and significance",
      "Provide constructive feedback for improvements"
    ],
    avatar: "🔍"
  },
  implementation_builder: {
    id: "implementation_builder",
    name: "Implementation Builder",
    role: "Code Generation & Artifacts",
    color: "#10B981", // Green
    responsibilities: [
      "Generate production-ready code from paper specifications",
      "Create comprehensive test suites",
      "Build benchmark and evaluation tools",
      "Ensure code quality and documentation"
    ],
    avatar: "🔨"
  },
  implementation_auditor: {
    id: "implementation_auditor",
    name: "Implementation Auditor",
    role: "Validation & Reproducibility",
    color: "#F97316", // Orange
    responsibilities: [
      "Verify code reproducibility and stability",
      "Conduct security and performance audits",
      "Validate artifact availability and completeness",
      "Ensure alignment between paper and implementation"
    ],
    avatar: "✅"
  }
};

export const qualityGates = [
  {
    id: 1,
    name: "Plan Approval",
    description: "Research plan meets academic standards",
    criteria: ["Hypothesis clarity ≥ 80%", "Methodology soundness verified", "References validated"],
    stage: 1
  },
  {
    id: 2,
    name: "Citation Verification",
    description: "All citations verified via DOI/ArXiv",
    criteria: ["100% citation verification", "Metadata accuracy", "No broken links"],
    stage: 2
  },
  {
    id: 3,
    name: "Peer Review Score",
    description: "Paper quality exceeds acceptance threshold",
    criteria: ["Overall score ≥ 85/100", "Reproducibility = 5.0", "No critical issues"],
    stage: 3
  },
  {
    id: 4,
    name: "Code Quality",
    description: "Implementation meets engineering standards",
    criteria: ["Test coverage ≥ 80%", "Linting passes", "Documentation complete"],
    stage: 4
  },
  {
    id: 5,
    name: "Reproducibility",
    description: "Experiments fully reproducible",
    criteria: ["Results variance < 2%", "Seeds stable", "Dependencies locked"],
    stage: 5
  },
  {
    id: 6,
    name: "Artifact Availability",
    description: "All artifacts publicly accessible",
    criteria: ["Code repository public", "Data available", "Docker image provided", "Docs complete"],
    stage: 5
  }
];
