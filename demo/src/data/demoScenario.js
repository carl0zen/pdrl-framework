/**
 * PDRL Demo Scenario Configuration
 * Pre-scripted demonstration of ML Reproducibility Paper generation
 */

export const demoScenario = {
  topic: "Machine Learning Reproducibility",
  targetVenue: "ICML",
  totalDuration: 15000, // 15 seconds total simulation
};

export const stages = [
  {
    id: 1,
    name: "Planning",
    agent: "author",
    duration: 3000,
    input: {
      topic: "Machine Learning Reproducibility",
      target_venue: "ICML",
      requirements: ["novel approach", "empirical validation", "reproducible results"]
    },
    output: {
      research_plan: {
        title: "Reproducibility in Modern Machine Learning: A Systematic Analysis",
        hypothesis: "Standardized reproducibility frameworks can improve ML research reliability by 40%",
        methodology: "Systematic literature review + empirical evaluation",
        verified_references: 30,
        expected_contributions: [
          "Novel reproducibility framework",
          "Benchmark suite for ML reproducibility",
          "Empirical analysis of 100+ ML papers"
        ]
      }
    },
    gate: {
      id: 1,
      name: "Plan Approval",
      criteria: ["Hypothesis clarity", "Methodology soundness", "Reference quality"],
      threshold: 80,
      score: 92,
      status: "pass"
    }
  },
  {
    id: 2,
    name: "Paper Draft",
    agent: "author",
    duration: 4000,
    input: {
      research_plan: "Stage 1 output"
    },
    output: {
      paper: {
        format: "LaTeX",
        pages: 12,
        sections: ["Abstract", "Introduction", "Related Work", "Methodology", "Experiments", "Results", "Discussion", "Conclusion"],
        citations: 32,
        figures: 3,
        tables: 2,
        word_count: 8500
      },
      artifacts: {
        tikz_figures: ["architecture_diagram.tex", "results_plot.tex", "framework_flow.tex"],
        bibliography: "references.bib"
      }
    },
    gate: {
      id: 2,
      name: "Citation Verification",
      criteria: ["DOI validation", "ArXiv verification", "Publication metadata"],
      threshold: 100,
      score: 100,
      status: "pass",
      details: {
        total_citations: 32,
        verified: 32,
        failed: 0
      }
    }
  },
  {
    id: 3,
    name: "Peer Review",
    agent: "peer_review_auditor",
    duration: 3000,
    input: {
      paper_draft: "Stage 2 output"
    },
    output: {
      audit_report: {
        overall_score: 92,
        rubric_scores: {
          novelty: 4.5,
          soundness: 4.8,
          significance: 4.3,
          clarity: 4.6,
          reproducibility: 5.0
        },
        strengths: [
          "Clear methodology with step-by-step reproducibility protocol",
          "Comprehensive empirical evaluation on 100+ papers",
          "Novel framework addresses critical gap in ML research"
        ],
        weaknesses: [
          "Could expand discussion on computational resource requirements",
          "Additional case studies would strengthen claims"
        ],
        recommendation: "Strong Accept"
      }
    },
    gate: {
      id: 3,
      name: "Peer Review Score",
      criteria: ["Overall score ≥ 85/100", "No critical weaknesses", "Reproducibility = 5.0"],
      threshold: 85,
      score: 92,
      status: "pass"
    }
  },
  {
    id: 4,
    name: "Implementation",
    agent: "implementation_builder",
    duration: 3000,
    input: {
      paper_specifications: "Stage 2 output",
      methodology: "Stage 1 research plan"
    },
    output: {
      codebase: {
        language: "Python 3.10",
        lines_of_code: 500,
        modules: [
          "reproducibility_framework.py",
          "benchmark_suite.py",
          "evaluation_metrics.py",
          "data_collectors.py"
        ],
        dependencies: ["numpy", "pandas", "scikit-learn", "pytorch", "matplotlib"],
        test_coverage: 85,
        documentation: "Complete API docs + usage examples"
      }
    },
    gate: {
      id: 4,
      name: "Code Quality",
      criteria: ["Test coverage ≥ 80%", "Linting passes", "Type hints present"],
      threshold: 80,
      score: 88,
      status: "pass"
    }
  },
  {
    id: 5,
    name: "Final Validation",
    agent: "implementation_auditor",
    duration: 2000,
    input: {
      paper: "Stage 2 output",
      code: "Stage 4 output"
    },
    output: {
      validation_report: {
        security_audit: {
          vulnerabilities: 0,
          security_score: 98
        },
        reproducibility_check: {
          experiments_reproducible: true,
          variance_threshold: 0.02,
          seed_stability: "confirmed"
        },
        benchmark_results: {
          runtime_performance: "Excellent",
          memory_efficiency: 92,
          scalability: "Linear to 10M samples"
        },
        artifact_availability: {
          code_repository: "github.com/example/pdrl-ml-repro",
          datasets: "zenodo.org/record/12345",
          docker_image: "Available",
          documentation: "Complete"
        }
      }
    },
    gate: [
      {
        id: 5,
        name: "Reproducibility",
        criteria: ["Experiments reproduce within 2% variance", "Seeds stable", "Artifacts available"],
        threshold: 95,
        score: 98,
        status: "pass"
      },
      {
        id: 6,
        name: "Artifact Availability",
        criteria: ["Code public", "Data accessible", "Docker available", "Docs complete"],
        threshold: 100,
        score: 100,
        status: "pass"
      }
    ]
  }
];

export const sampleCitations = [
  {
    id: 1,
    text: "Reproducibility in Machine Learning Research",
    doi: "10.1145/3330472",
    arxiv: "arXiv:1909.03004",
    status: "pending"
  },
  {
    id: 2,
    text: "A Systematic Review of Reproducibility in ML",
    doi: "10.1038/s41586-020-2649-2",
    arxiv: null,
    status: "pending"
  },
  {
    id: 3,
    text: "Checklist for ML Reproducibility",
    doi: "10.1162/99608f92.7ccb8c3a",
    arxiv: "arXiv:2011.03395",
    status: "pending"
  },
  {
    id: 4,
    text: "Reproducibility Crisis in ML",
    doi: "10.1126/science.aaw9285",
    arxiv: null,
    status: "pending"
  },
  {
    id: 5,
    text: "Tools for Reproducible ML Experiments",
    doi: "10.1145/3411764.3445518",
    arxiv: "arXiv:2101.03285",
    status: "pending"
  }
];

export const finalMetrics = {
  totalTime: "15 seconds (simulated 28 days)",
  realWorldTime: "4.2 weeks",
  manualTime: "12 weeks",
  timeSaved: "60%",
  citationsVerified: "32/32",
  citationRate: "100%",
  qualityGatesPassed: "6/6",
  gatePassRate: "100%",
  finalScore: "92/100",
  agentIterations: 5
};
