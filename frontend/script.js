
const jobList = document.getElementById("jobList");
const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const jobCount = document.getElementById("jobCount");
const emptyState = document.getElementById("emptyState");
const errorMessage = document.getElementById("errorMessage");
const clearBtn = document.getElementById("clearBtn");

let allJobs = [];

function normalizeCity(city) {
    const aliases = {
        "bangalore": "Bengaluru",
        "gurgaon": "Gurugram",
        "delhi": "New Delhi",
        "navi mumbai": "Mumbai"
    };

    const normalized = String(city || "").trim().toLowerCase();

    return aliases[normalized] ||
        normalized.replace(/\b\w/g, char => char.toUpperCase());
}

function minYears(experience) {
    const value = String(experience || "").toLowerCase();

    if (value.includes("fresher") || value.includes("intern")) {
        return 0;
    }

    const numbers = value.match(/\d+/g);

    return numbers ? Math.min(...numbers.map(Number)) : null;
}

function isFresher(job) {
    const years = minYears(job.experience);
    return years !== null && years <= 1;
}

function deduplicate(jobs) {
    const seen = new Set();

    return jobs.filter(job => {
        const key = [
            job.company,
            job.title,
            normalizeCity(job.city)
        ].map(value => String(value || "").trim().toLowerCase())
         .join("|");

        if (seen.has(key)) return false;

        seen.add(key);
        return true;
    });
}

function populateCities(jobs) {
    const cities = [...new Set(jobs.map(job => normalizeCity(job.city)))]
        .sort();

    cities.forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        cityFilter.appendChild(option);
    });
}

function formatDate(date) {
    if (!date) return "Date unavailable";

    const parsed = new Date(date + "T00:00:00");

    if (Number.isNaN(parsed.getTime())) return date;

    return parsed.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

function createJobCard(job) {
    const card = document.createElement("article");
    card.className = "job-card";

    const top = document.createElement("div");
    top.className = "job-top";

    const company = document.createElement("span");
    company.className = "company";
    company.textContent = job.company;

    const tag = document.createElement("span");
    tag.className = "fresher-tag";
    tag.textContent = "FRESHER FRIENDLY";

    top.append(company, tag);

    const title = document.createElement("h3");
    title.textContent = job.title;

    const meta = document.createElement("div");
    meta.className = "job-meta";

    const city = document.createElement("span");
    city.textContent = "📍 " + normalizeCity(job.city);

    const experience = document.createElement("span");
    experience.textContent = "💼 " + job.experience;

    meta.append(city, experience);

    const bottom = document.createElement("div");
    bottom.className = "job-bottom";

    const date = document.createElement("span");
    date.className = "posted-date";
    date.textContent = "Posted " + formatDate(job.posted_on);

    const link = document.createElement("a");
    link.className = "apply-link";
    link.textContent = "View job →";

    try {
        const parsedUrl = new URL(job.url);

        if (parsedUrl.protocol === "http:" ||
            parsedUrl.protocol === "https:") {
            link.href = parsedUrl.href;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        } else {
            link.removeAttribute("href");
        }
    } catch {
        link.removeAttribute("href");
    }

    bottom.append(date, link);
    card.append(top, title, meta, bottom);

    return card;
}

function renderJobs() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedCity = cityFilter.value.toLowerCase();

    const filtered = allJobs.filter(job => {
        const matchesSearch =
            job.title.toLowerCase().includes(query) ||
            job.company.toLowerCase().includes(query);

        const matchesCity =
            !selectedCity ||
            normalizeCity(job.city).toLowerCase() === selectedCity;

        return matchesSearch && matchesCity;
    });

    jobList.replaceChildren(
        ...filtered.map(job => createJobCard(job))
    );

    jobCount.textContent =
        `${filtered.length} opportunities found`;

    emptyState.hidden = filtered.length !== 0;
}

async function loadJobs() {
    try {
        const response = await fetch("../data/jobs.json");

        if (!response.ok) {
            throw new Error("Could not load jobs.json");
        }

        const jobs = await response.json();

        allJobs = deduplicate(jobs)
            .filter(isFresher)
            .map(job => ({
                ...job,
                city: normalizeCity(job.city)
            }))
            .sort((a, b) =>
                String(b.posted_on || "").localeCompare(
                    String(a.posted_on || "")
                )
            );

        populateCities(allJobs);
        renderJobs();

    } catch (error) {
        console.error(error);
        errorMessage.hidden = false;
        jobCount.textContent = "Unable to load jobs";
    }
}

searchInput.addEventListener("input", renderJobs);
cityFilter.addEventListener("change", renderJobs);

clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    cityFilter.value = "";
    renderJobs();
});

loadJobs();
