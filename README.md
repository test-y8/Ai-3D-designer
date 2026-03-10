# AI 3D Designer

This repository contains a prototype for a browser-based 3D creation platform that runs entirely in the browser and integrates AI-driven modelling, texturing, animation, and rendering.

## Repository structure

- `frontend/` – React app with Three.js viewport and basic tooling
- `backend/` – Node.js Express server exposing APIs used by the frontend
- `docs/` – architecture diagrams, database schema, AI integration plan, roadmap

## Getting started

### Frontend

```bash
cd frontend
npm install
npm start
```

This will open a development server on `http://localhost:3000` with a simple spinning cube and orbit controls.

### Backend

```bash
cd backend
npm install
npm run dev
```

The API server will listen on port 4000 and expose a health check at `/api/health` plus simple project and AI endpoints.

Refer to the `docs/` folder for design documentation and next steps.

