# Pehla Kadam — Fresher Job Feed

A lightweight job discovery platform built as part of the Beep Engineering Hiring Task.

Pehla Kadam helps fresh graduates discover entry-level jobs and internships across Indian cities. The project uses a dataset of 325 fictional job postings.

**Live Website:** https://harshselokar26.github.io/pehla-kadam-job-feed/frontend/

**GitHub Repository:** https://github.com/harshselokar26/pehla-kadam-job-feed

---

## Features

### Backend
- Experience parsing and fresher eligibility detection.
- Case-insensitive city normalization and alias handling.
- Duplicate job removal using normalized company, title and city.
- Search jobs by city and role.
- Fresher-only filtering by default.
- Results sorted by posting date, newest first.
- REST API built using FastAPI.

### Frontend
- Mobile-first responsive interface.
- Job listings loaded from `data/jobs.json`.
- Search by job title or company.
- Filter jobs by city.
- Fresher-friendly job labels.
- Newest-first job sorting.
- Clear filters functionality.

---

## Tech Stack

| Component | Technology |
|---|---|
| Backend | Python |
| API Framework | FastAPI |
| Frontend | HTML, CSS, JavaScript |
| Dataset | JSON |
| Testing | Pytest |
| Deployment | GitHub Pages |

---

## Project Structure

```text
pehla-kadam-job-feed/
│
├── data/
│   └── jobs.json
│
├── jobfeed/
│   ├── __init__.py
│   └── feed.py
│
├── tests/
│   └── test_feed.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── main.py
├── requirements.txt
├── ISSUE.md
├── NOTES.md
├── README.md
└── .gitignore
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/harshselokar26/pehla-kadam-job-feed.git

cd pehla-kadam-job-feed
```

### 2. Create a virtual environment

Windows:

```bash
python -m venv .venv
.venv\Scripts\activate
```

### 3. Install dependencies

```bash
python -m pip install -r requirements.txt
python -m pip install pytest
```

### 4. Run tests

```bash
python -m pytest -q
```

The original supplied tests should pass without modifying the test files.

---

## Running the Backend

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The API runs locally at:

```text
http://127.0.0.1:8000
```

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/jobs` | Retrieve fresher jobs |
| GET | `/jobs?city=Pune` | Filter jobs by city |
| GET | `/jobs?q=analyst` | Search by job title |
| GET | `/jobs?city=Pune&q=analyst` | Combine city and role filters |
| GET | `/jobs?fresher_only=false` | Include non-fresher jobs |
| GET | `/health` | Check API health |

Example request:

```http
GET /jobs?city=Pune&q=analyst
```

Example response:

```json
[
  {
    "id": "J156",
    "title": "Data Analyst",
    "company": "Acme Labs",
    "city": "Pune",
    "experience": "0-2 yrs",
    "posted_on": "2026-11-13"
  }
]
```

The response contains matching jobs sorted by posting date, newest first.

---

## Running the Frontend Locally

From the project root, start a static HTTP server:

```bash
python -m http.server 8080
```

Open:

```text
http://localhost:8080/frontend/
```

The frontend loads the supplied JSON dataset directly and works independently of the FastAPI server.

---

## Bug Fixes

The following issues from `ISSUE.md` were addressed:

1. **Experience parsing:** Corrected minimum experience extraction so roles such as `0-2 yrs` and `1-3 years` are correctly identified as fresher-friendly.
2. **City normalization:** Made city aliases and comparisons case-insensitive.
3. **Duplicate cleaning:** Normalized company, title and city values before duplicate detection.
4. **URL cleanup:** Added normalization to remove common tracking parameters when processing job URLs.

The original test files and supplied dataset were preserved.

---

## Deployment

The static frontend is deployed using GitHub Pages.

**Live URL:** https://harshselokar26.github.io/pehla-kadam-job-feed/frontend/

The FastAPI backend is available for local execution. It has not been separately deployed to a public API hosting service.

---

## Dataset Disclaimer

All 325 job postings are fictional sample data provided for the Beep Engineering Hiring Task. They do not represent actual vacancies or hiring opportunities.

---

