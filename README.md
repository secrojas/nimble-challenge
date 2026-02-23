# Nimble Challenge

Mini React app that fetches open job positions and lets a candidate submit their GitHub repository URL as an application.

## Stack

- React 19 + Vite
- Tailwind CSS v4
- Native `fetch` (no extra libraries)

## Setup

```bash
npm install
cp .env.example .env   # fill in your values
npm run dev
```

## Environment variables

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Base URL of the challenge API |
| `VITE_CANDIDATE_EMAIL` | Email used to fetch candidate data |

## Project structure

```
src/
├── services/
│   └── api.js          # API calls (getCandidate, getJobs, applyToJob)
├── components/
│   ├── JobList.jsx     # Renders the list of positions
│   └── JobItem.jsx     # Individual position with input and submit
└── App.jsx             # Data fetching and global state
```

## How it works

1. On load, fetches candidate data and job listings in parallel
2. Displays the candidate name and list of open positions
3. Each position has a GitHub repo URL input and an Apply button
4. On submit, posts the application to the API and shows feedback
