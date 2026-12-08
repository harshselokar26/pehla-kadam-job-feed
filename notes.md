# NOTES

- Fixed `min_years()` to identify the lowest experience requirement, including `0-2 yrs` and `1-3 years`.
- Made city normalization and alias matching case-insensitive.
- Fixed duplicate detection by normalizing company, title and city names.
- Added `search(jobs, city=None, role_contains=None, fresher_only=True)`.
- Added FastAPI `GET /jobs` with city, role and fresher filters.
- Sorted search results by posting date, newest first.
- Built a mobile-first frontend with job cards, city filtering and title/company search using `data/jobs.json`.
- Preserved the original tests and dataset; did not remove supplied functionality.
- Avoided unnecessary frontend frameworks and kept the frontend lightweight with HTML, CSS and JavaScript.

-------------------------------------------------------end------------------------------------------------------