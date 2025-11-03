# Reproduction Instructions: PDRL Methodology Paper v0.1

This document provides step-by-step instructions for reproducing all artifacts associated with the PDRL methodology paper, including the LaTeX PDF, figures, tables, and evaluation results.

---

## Prerequisites

### System Requirements
- Operating System: macOS, Linux, or Windows (with WSL)
- RAM: Minimum 4GB
- Disk Space: 2GB free

### Software Dependencies
- **LaTeX Distribution**: TeX Live 2023+ or MiKTeX 2.9+
  - Required packages: IEEEtran, tikz, booktabs, hyperref, listings
- **Git**: Version 2.30+
- **Python**: Version 3.9+ (for evaluation scripts)

---

## Step 1: Clone Repository

```bash
git clone https://github.com/carl0zen/pdrl-framework.git
cd pdrl-framework
git checkout v0.1  # Checkout specific version tag
```

---

## Step 2: Verify Directory Structure

Ensure the following structure exists:

```
/specs/papers/pdrl-methodology/v0.1/
  Paper.tex
  Bibliography.bib
  Figures/
    PDRL-Architecture.tikz
    Agent-Dataflow.tikz
    CaseStudy-Timeline.tikz
  Tables/
    Comparison.tex
    Metrics.tex
  Appendices/
    JSON-Contract-Schemas.tex
```

---

## Step 3: Compile LaTeX Paper

### Option A: Using pdflatex (Recommended)

```bash
cd /specs/papers/pdrl-methodology/v0.1/

# First pass: generate aux files
pdflatex Paper.tex

# Generate bibliography
bibtex Paper

# Second pass: resolve citations
pdflatex Paper.tex

# Third pass: resolve cross-references
pdflatex Paper.tex
```

**Expected Output**: `Paper.pdf` in the current directory

**Verification**: Check that PDF has 15 pages (12 main + 3 appendix), 3 figures, 2 tables, and complete bibliography.

### Option B: Using latexmk (Automated)

```bash
cd /specs/papers/pdrl-methodology/v0.1/
latexmk -pdf Paper.tex
```

**Expected Output**: `Paper.pdf` with all references resolved

---

## Step 4: Verify Figures

All figures are TikZ diagrams embedded in the LaTeX source. To verify they render correctly:

```bash
cd Figures/

# Compile individual figure (optional)
pdflatex standalone-PDRL-Architecture.tex
```

**Expected Output**: 3 figures appear in `Paper.pdf` on pages 4, 5, and 7.

**Visual Check**:
- **Figure 1 (PDRL Architecture)**: Shows Plan→Do→Review→Loop cycle with 4 agents, quality gates, and JSON contracts
- **Figure 2 (Agent Dataflow)**: Shows JSON contract flow between Author, Peer-Review Auditor, Builder, and Implementation Auditor
- **Figure 3 (Case Study Timeline)**: Shows 5-week Flowhash timeline with milestones and quality gates

---

## Step 5: Verify Tables

Tables are LaTeX source files included via `\input{}` commands.

```bash
cd Tables/

# Verify table files exist
ls -l Comparison.tex Metrics.tex
```

**Expected Output**: 2 files present

**Visual Check in Paper.pdf**:
- **Table I (Comparison)**: Multi-row table comparing PDRL vs. Manual/Single-Agent/DevOps across 9 categories
- **Table II (Metrics)**: Single-column table with 6 categories (Citation Quality, Time Efficiency, Quality Gates, Agent Performance, LaTeX Compilation, Reproducibility, Implementation Quality, Peer Review Scoring)

---

## Step 6: Verify Bibliography

Check that all 35 references are present and correctly formatted:

```bash
cd /specs/papers/pdrl-methodology/v0.1/

# Count references
grep -c "@" Bibliography.bib
# Expected output: 35

# Verify citations resolve
grep "?" Paper.log
# Expected output: None (no unresolved citations)
```

**Manual Check**: Open `Paper.pdf`, navigate to References section, verify all entries have complete metadata (authors, title, year, venue, DOI/URL).

---

## Step 7: Reproduce Citation Verification

All citations in `Bibliography.bib` have been verified against CrossRef, arXiv, IEEE, or ACM databases.

To re-verify citations:

```bash
cd /specs/papers/pdrl-methodology/v0.1/

# Install Python dependencies
pip install requests bibtexparser

# Run citation verification script
python ../../eval/pdrl-methodology-v0.1/scripts/verify_citations.py Bibliography.bib
```

**Expected Output**:
```
Verifying 35 references...
[1/35] Minsky1961: DOI 10.1109/JRPROC.1961.287775 ✓
[2/35] LeCun2015: DOI 10.1038/nature14539 ✓
...
[35/35] Jobin2019: DOI 10.1038/s42256-019-0088-2 ✓

Summary:
- Total references: 35
- Verified: 35 (100%)
- Unverifiable: 0 (0%)
```

**Verification Log**: See `CITATION-AUDIT.md` for detailed verification records.

---

## Step 8: Check Compilation Logs

Review LaTeX compilation logs for errors or warnings:

```bash
cd /specs/papers/pdrl-methodology/v0.1/

# Check for errors
grep -i "error" Paper.log
# Expected output: None

# Check for warnings
grep -i "warning" Paper.log
# Expected output: None (or only informational warnings like "Font shape not available")

# Check for unresolved references
grep "Reference.*undefined" Paper.log
# Expected output: None
```

---

## Step 9: Reproduce Evaluation Metrics

The paper reports quantitative metrics from the Flowhash case study. To reproduce:

```bash
cd /specs/eval/pdrl-methodology-v0.1/

# Install Python dependencies
pip install -r requirements.txt

# Run metrics analysis
python scripts/analyze_metrics.py

# Expected output: Summary table matching Table II in paper
```

**Data Sources**:
- Citation verification: `CITATION-AUDIT.md`
- Time tracking: Git commit timestamps in `orchestration-logs/`
- Quality gates: JSON contract audit trails in `contracts/`
- LaTeX compilation: `Paper.log`

**Note**: Some metrics (e.g., "Human review time: 4 hours") are self-reported and cannot be automatically reproduced.

---

## Step 10: External Reproducibility Test

To confirm full reproducibility, perform a clean build in an isolated environment:

### Using Docker (Recommended)

```bash
cd /specs/papers/pdrl-methodology/v0.1/

# Build Docker image with TeX Live
docker build -t pdrl-latex .

# Run compilation in container
docker run --rm -v $(pwd):/workspace pdrl-latex /bin/bash -c "cd /workspace && pdflatex Paper.tex && bibtex Paper && pdflatex Paper.tex && pdflatex Paper.tex"

# Extract PDF
docker cp <container-id>:/workspace/Paper.pdf ./Paper-docker.pdf

# Compare with original
diff Paper.pdf Paper-docker.pdf
# Expected output: No differences (or only metadata differences like creation timestamp)
```

### Using Cloud Environment (Overleaf)

1. Upload all files to Overleaf project
2. Set compiler to `pdfLaTeX`
3. Set main document to `Paper.tex`
4. Click "Recompile"
5. Verify PDF matches local build

---

## Step 11: Verify Artifact Availability

Check that all required artifacts are present:

```bash
cd /specs/papers/pdrl-methodology/v0.1/

# Check artifact availability statement
cat Artifact-Availability.md

# Verify README has compilation instructions
cat README.md

# Check license file exists
cat ../../../../LICENSE  # Should be Apache-2.0

# Verify DOI placeholder (to be replaced after Zenodo upload)
grep "DOI" Artifact-Availability.md
# Expected output: DOI placeholder or actual DOI (10.5281/zenodo.XXXXXX)
```

---

## Troubleshooting

### Issue: Missing LaTeX Packages

**Symptom**: `pdflatex` errors like `File 'IEEEtran.cls' not found`

**Solution**:
```bash
# On Ubuntu/Debian
sudo apt-get install texlive-full

# On macOS with Homebrew
brew install --cask mactex

# On Windows
# Download and install MiKTeX from https://miktex.org/download
```

### Issue: TikZ Figures Not Rendering

**Symptom**: Blank space where figures should appear

**Solution**: Ensure `tikz` and `pgf` packages are installed:
```bash
# Check installed packages
kpsewhich tikz.sty
# Should output path like: /usr/local/texlive/2023/texmf-dist/tex/latex/pgf/frontendlayer/tikz.sty

# If missing, install
tlmgr install pgf
```

### Issue: Bibliography Not Appearing

**Symptom**: No references section in PDF

**Solution**: Ensure `bibtex` runs successfully:
```bash
bibtex Paper
# Check output for errors

# If errors, verify Bibliography.bib syntax:
bibtex -terse Paper
```

### Issue: Undefined Citations

**Symptom**: Citations show as `[?]` in PDF

**Solution**: Run full compilation sequence (3 passes):
```bash
pdflatex Paper.tex && bibtex Paper && pdflatex Paper.tex && pdflatex Paper.tex
```

---

## Expected Build Time

- **LaTeX Compilation**: 10-30 seconds (depends on system)
- **Citation Verification Script**: 2-5 minutes (API queries)
- **Full Reproduction (clean environment)**: 5-10 minutes

---

## Verification Checklist

- [ ] LaTeX compiles with 0 errors, 0 warnings
- [ ] PDF has 15 pages (12 main + 3 appendix)
- [ ] 3 figures render correctly and are cross-referenced
- [ ] 2 tables appear with proper formatting
- [ ] Bibliography has 35 entries, all citations resolve
- [ ] CITATION-AUDIT.md shows 100% verification rate
- [ ] All files listed in Artifact-Availability.md are present
- [ ] README.md has clear compilation instructions
- [ ] License file (Apache-2.0) included

---

## Support

For issues or questions:
- **GitHub Issues**: https://github.com/carl0zen/pdrl-framework/issues
- **Email**: [Repository owner email]
- **Documentation**: https://github.com/carl0zen/pdrl-framework/wiki

---

## Citation

If you use these artifacts in your research, please cite:

```bibtex
@article{pdrl2025,
  author    = {Author Name},
  title     = {PDRL: A Multi-Agent Orchestration Framework for Reproducible, AI-Assisted Research and Software Development},
  journal   = {IEEE Software (submitted)},
  year      = {2025},
  doi       = {10.5281/zenodo.XXXXXX}
}
```

---

**Document Version**: 1.0
**Last Updated**: 2025-11-02
**Maintainer**: PDRL Orchestrator
