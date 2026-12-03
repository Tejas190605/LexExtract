# LexExtract — Technical Overview

## Architecture

LexExtract uses a three-tier architecture separating the React/Tailwind client (`frontend/`), FastAPI extraction & governance API (`backend/app/`), and SQLAlchemy relational persistence (`backend/app/models/`).

```mermaid
flowchart LR
    UI["React 18 + Tailwind CSS UI<br/>(frontend/src)"] -->|"Bearer JWT + REST JSON"| API["FastAPI Router (/api/v1)<br/>auth, documents, analyses, evaluation, admin"]
    API --> Guard["RBAC + Ownership Isolation<br/>(USER / ANALYST / ADMIN)"]
    API --> Extract["PDF (PyMuPDF) & DOCX Extractor<br/>+ Magic-Byte & 10 MB Validation"]
    Extract --> Preproc["Citation-Preserving Preprocessor<br/>(Section/Article normalization)"]
    Preproc --> Keywords["Hybrid Keyword Scorer<br/>0.40 TF-IDF + 0.35 RAKE + 0.25 Lexicon"]
    Preproc --> NER["Hybrid Legal NER<br/>spaCy + Deterministic Gazetteers"]
    Preproc --> Clauses["Clause, Obligation & Fact Finder<br/>(13 Clause Categories)"]
    API --> DB[("SQLAlchemy 2.0 DB<br/>(SQLite / PostgreSQL)<br/>+ UUID File Storage")]
```

## Key Design Decisions

- **Deterministic Hybrid Keyword Scoring (`backend/app/services/scoring.py`)**: Normalizes TF-IDF (`0.40`) and RAKE co-occurrence (`0.35`) signals per document and combines them with domain lexicon scores (`0.25`) so results are reproducible without external LLM calls.
- **Boundary-Safe Upload Storage (`backend/app/services/document_validator.py`, `backend/app/services/file_storage.py`)**: Validates `.pdf` (`%PDF-`) and `.docx` (`PK\x03\x04`) magic bytes up to 10 MB, stores files under UUID names, verifies boundaries with `os.path.commonpath`, and sanitizes `Content-Disposition` filenames on download.
- **Schema-Aligned Insights (`backend/app/schemas/insights.py`)**: Exposes `source_page`, `relevant_text`, `obligation`, and `source_sentence` directly from clause/obligation/fact extraction to support bi-directional "Find in Doc" navigation in `DocumentViewerPage.jsx` and `AnalysisResultsPage.jsx`.
- **Fail-Closed Security Boundaries (`backend/app/core/config.py`, `backend/main.py`)**: Rejects default development `SECRET_KEY` values in `production` mode and skips automatic seeding of demo accounts when `ENVIRONMENT=production`.
