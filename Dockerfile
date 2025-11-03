# PDRL Framework - Reproducible LaTeX Build Environment
# Base image: Full TeX Live distribution
FROM texlive/texlive:latest

# Metadata
LABEL maintainer="Carlos Eduardo Pérez Priego <carlos@perezpriego.com>"
LABEL description="Reproducible LaTeX compilation environment for PDRL Framework papers"
LABEL version="1.0"

# Install additional utilities
RUN apt-get update && apt-get install -y \
    make \
    git \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /workspace

# Copy paper files
COPY specs/papers/pdrl-methodology /workspace/papers

# Default command: Compile v0.3 camera-ready paper
CMD ["sh", "-c", "cd /workspace/papers/v0.3/Camera-Ready && pdflatex Paper-Final.tex && bibtex Paper-Final && pdflatex Paper-Final.tex && pdflatex Paper-Final.tex && echo 'Compilation complete. PDF generated at Paper-Final.pdf'"]

# Build instructions:
# docker build -t pdrl-latex:latest .
#
# Run instructions:
# docker run --rm -v $(pwd)/specs/papers/pdrl-methodology/v0.3/Camera-Ready:/workspace/output pdrl-latex:latest
#
# Or compile interactively:
# docker run --rm -it -v $(pwd):/workspace pdrl-latex:latest /bin/bash
