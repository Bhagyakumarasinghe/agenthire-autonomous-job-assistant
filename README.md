# AgentHire AI - Autonomous Job Application Assistant

AgentHire AI is a full-stack agentic job application assistant with a React dashboard, Express API, MongoDB storage, and AI-powered workflows for CV analysis, job matching, and application support.

## Project Structure

```text
Autonomous Job Application Assistant/
  backend/
    src/
      agents/
      config/
      controllers/
      middleware/
      models/
      routes/
      services/
      utils/
    .env.example
    package.json
  frontend/
    src/
      api/
      components/
      context/
      pages/
      styles.css
    .env.example
    package.json
    vite.config.js
  package.json
```

## Backend First

The backend follows an MVC-style structure:

- `models/` stores MongoDB schemas for users, CVs, jobs, and applications.
- `controllers/` handles HTTP requests and responses.
- `services/` contains business logic, parsing, scoring, and persistence helpers.
- `agents/` contains the AI-facing agent functions.
- `middleware/` handles auth, uploads, and errors.

### Backend API Endpoints

- `POST /register`
- `POST /login`
- `POST /upload-cv`
- `POST /analyze-cv`
- `POST /match-jobs`
- `POST /generate-cover-letter`
- `GET /track-applications`
- `POST /track-applications`
- `PATCH /track-applications/:id`

### Backend Features

- Upload and extract text from PDF, DOCX, DOC, and TXT CV files.
- Analyze CVs for skills, strengths, keywords, and experience signals.
- Simulate LinkedIn job scraping by default.
- Optional Playwright scraper hook when `USE_PLAYWRIGHT=true`.
- Generate tailored cover letters, follow-up emails, and salary suggestions.
- Track applications in MongoDB.
- Log agent decisions to the server console.

## Frontend Next

The React app provides a dashboard-style UI with pages for:

- Login and registration
- CV upload and analysis
- Job matches
- Application tracker
- Cover letter generation

The frontend stores the auth token in local storage and sends it with every request.

## Integration Flow

1. Register or log in.
2. Upload a CV from the Upload CV page.
3. Let the CV Analyzer Agent extract skills and experience.
4. Run job matching to generate scored job recommendations.
5. Save a job to the tracker or generate a cover letter.
6. Update application statuses from the tracker.

## Setup

### 1) Backend

```bash
cd backend
copy .env.example .env
npm install
npm run dev
```

Set these values in `backend/.env`:

- `MONGODB_URI`
- `JWT_SECRET`
- `OPENAI_API_KEY` optional, but recommended
- `CLIENT_URL`

### 2) Frontend

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

Set `VITE_API_URL` to your backend URL if it is not running on the default `http://localhost:5000`.

### 3) Run Both from the Root

From the project root:

```bash
npm install
npm run dev
```

This starts:

- Frontend on `http://localhost:5173`
- Backend on `http://localhost:5000`

## Notes

- If `OPENAI_API_KEY` is not set, the app falls back to deterministic heuristic agents.
- LinkedIn scraping is mocked by default. Set `USE_PLAYWRIGHT=true` to enable the Playwright hook.
- The project is beginner-friendly, but the structure is scalable and ready for expansion.
