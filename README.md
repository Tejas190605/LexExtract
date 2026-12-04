# LexExtract — Legal Document Keyword & Entity Extractor

Three-tier legal document intelligence platform built with **FastAPI**, **SQLAlchemy 2.0**, **PyMuPDF**, **spaCy + deterministic legal gazetteers**, and **React 18 + Tailwind CSS**. Performs transparent keyword extraction, legal NER, clause & obligation detection, contract comparison, PDF/JSON report generation, and role-based governance logging without relying on external paid LLM APIs.


## Live Demo & Screenshots

- **Live Application:** [https://tejas190605.github.io/LexExtract/](https://tejas190605.github.io/LexExtract/)
- **Demo Access:** Self-registration / login with PDF upload, keyword extraction, and document comparison

![LexExtract Desktop Overview](docs/screenshots/01-overview.png)

![LexExtract Legal Scenario & Contract Comparison](docs/screenshots/03-document-comparison.png)

<details>
<summary>Mobile Responsive View</summary>

![LexExtract Mobile View](docs/screenshots/02-mobile-view.png)

</details>

## Key Capabilities

- **Validated PDF & DOCX Ingestion**: Enforces extension, MIME type, magic-byte header signatures (`%PDF-`, `PK\x03\x04`), 10 MB size ceiling, SHA-256 hashing, and `os.path.commonpath` storage isolation.
- **Citation-Preserving Preprocessing (`backend/app/services/text_preprocessor.py`)**: Normalizes whitespace and line-break hyphenation while keeping statutory citations (e.g., `Section 10(2)`, `Article 226`) intact.
- **Hybrid Keyword Ranking (`backend/app/services/scoring.py`)**: Combines min-max normalized **TF-IDF (40%)**, **RAKE graph co-occurrence (35%)**, and **domain legal lexicon scoring (25%)**.
- **Hybrid Legal NER & Gazetteers (`entity_extractor.py`, `legal_entity_rules.py`)**: Combines spaCy `en_core_web_sm` entities with deterministic judicial/statutory rules and frequency tracking.
- **Clauses, Obligations, Facts & Comparison (`clause_obligation_service.py`)**: Screens 13 standard contract clause categories, extracts modal obligations (`shall`, `must`, `shall not`), normalizes currency/date facts, compares two documents via TF-IDF cosine similarity + redline diffs, and maps items back to source pages (`source_page`).
- **Role-Based Access & Governance Audit Trail**: JWT authentication, Argon2/bcrypt password hashing, `USER`/`ANALYST`/`ADMIN` RBAC isolation, PyMuPDF PDF/JSON report exports, and immutable audit logs.

## Architecture & Documentation

See [docs/TECHNICAL_OVERVIEW.md](docs/TECHNICAL_OVERVIEW.md) for the system flowchart and module breakdown, plus:
- [docs/API_REFERENCE.md](docs/API_REFERENCE.md)
- [docs/NLP_PIPELINE.md](docs/NLP_PIPELINE.md)
- [docs/EVALUATION_METHODOLOGY.md](docs/EVALUATION_METHODOLOGY.md)
- [docs/DATABASE_DOCUMENTATION.md](docs/DATABASE_DOCUMENTATION.md)
- [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)

## Tech Stack

- **Backend**: Python 3.12, FastAPI, Uvicorn, SQLAlchemy 2.0, Pydantic v2, PyMuPDF (`fitz`), `python-docx`, `scikit-learn`, `spacy` (`en_core_web_sm`), `passlib`/`argon2-cffi`, `PyJWT`
- **Frontend**: React 18, Vite 5, Tailwind CSS 3.4, Axios, Lucide React
- **Storage**: SQLite (local/dev) or PostgreSQL via `DATABASE_URL`

## Visual Showcase

| Workspace & Dashboard | Document Analysis Results |
| :---: | :---: |
| ![Workspace](screenshots/01_LexExtract_Workspace.png) | ![Analysis Results](screenshots/02_LexExtract_Analysis_Results.png) |

| Document Viewer & Intelligence | Contract Comparison & Redline |
| :---: | :---: |
| ![Document Viewer](screenshots/03_LexExtract_Document_Viewer.png) | ![Comparison](screenshots/05_LexExtract_Comparison.png) |

## Local Setup

### Windows (PowerShell)

```powershell
git clone https://github.com/Tejas190605/LexExtract.git
cd LexExtract

# 1. Backend
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m spacy download en_core_web_sm
Copy-Item .env.example .env
uvicorn main:app --host 127.0.0.1 --port 8000 --reload

# 2. Frontend (new terminal)
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

### macOS / Linux

```bash
git clone https://github.com/Tejas190605/LexExtract.git
cd LexExtract

cd backend && python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt && python -m spacy download en_core_web_sm
cp .env.example .env
uvicorn main:app --host 127.0.0.1 --port 8000 --reload

# New terminal:
cd frontend && npm install && cp .env.example .env && npm run dev
```

In development (`ENVIRONMENT=development`), startup initializes the local SQLite database (`backend/storage/lexextract.db`) and seeds development accounts plus `sample_documents/sample_contract.pdf`. Quick-fill demo buttons on the login screen are shown only in Vite dev mode or when `VITE_ENABLE_DEMO_LOGIN=true`. In `ENVIRONMENT=production`, auto-seeding is disabled and a non-default `SECRET_KEY` (>= 32 chars) is enforced at startup.

## Verification

```powershell
# Backend tests (from backend/)
.\.venv\Scripts\pytest.exe tests/ -q

# Frontend production build (from frontend/)
npm run build
```

## Disclaimer & Limitations

LexExtract is an automated text extraction and document review aid—not legal advice. Clause detection, entity recognition, and obligation extraction use rule-based + classical NLP heuristics and must be verified against the original legal instrument.