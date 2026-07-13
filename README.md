# Maven Project Build Automation (Full-Stack)

An interactive, beginner-friendly educational web application simulating how Apache Maven automates the Java project build lifecycle, now supported by a Node.js Express backend.

## Overview
This full-stack application is designed for student developers and Java beginners to easily grasp Maven's core concepts:
- **Build Lifecycles & Phases:** Visual representation of `clean`, `validate`, `compile`, `test`, `package`, `verify`, `install`, and `deploy`.
- **Directory Layout Convention:** Conventional structure mapping of where production files, testing files, and build outputs go.
- **Dependency Management:** Code snippets demonstrating `pom.xml` configurations.
- **CLI Commands Cheat Sheet:** Useful Maven commands with quick-copy utilities.
- **Full-Stack Quiz:** Interactive 5-question evaluation validated on the server side.
- **Backend Simulation:** Build simulation parameters and terminal logs served dynamically from backend APIs.

## Tech Stack
- **Frontend:**
  - **HTML5:** Semantic architecture, accessible forms, and SVG graphics.
  - **CSS3:** Custom variable-driven styles, responsive grids, transitions, terminal interface styling.
  - **JavaScript (Vanilla):** Dynamic build steps, logging simulation engine, copy helper API, scoring engine.
- **Backend:**
  - **Node.js & Express:** Serves backend APIs (`/api/quiz` and `/api/simulate`) and statically serves files.
  - **Vercel Serverless Functions:** Integrated serverless endpoints inside the `/api` directory for zero-config cloud deployment.

## How to Run Locally

First, install dependencies:
```bash
npm install
```

Start the local Express server:
```bash
npm start
```
Then open [http://localhost:3000](http://localhost:3000) in your web browser.

## API Endpoints
- `GET /api/simulate`: Returns build phase steps, configurations, and mock terminal logs.
- `GET /api/quiz`: Returns quiz questions and multiple-choice options (without correct answers).
- `POST /api/quiz`: Submits user answers for evaluation, returning correct answer keys and performance grading.
