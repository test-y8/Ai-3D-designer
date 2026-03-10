# Backend API Design

The server exposes RESTful endpoints grouped by feature. Authentication is assumed via JWT in the `Authorization` header.

## Authentication

- `POST /api/auth/register` – create a new user
- `POST /api/auth/login` – obtain JWT token
- `GET /api/auth/me` – current user details

## Projects & Scenes

- `GET /api/projects` – list user projects
- `POST /api/projects` – create project
- `GET /api/projects/:id` – get project metadata
- `PUT /api/projects/:id` – update project
- `DELETE /api/projects/:id` – delete project
- `GET /api/projects/:id/scenes` – list scenes
- `POST /api/projects/:id/scenes` – create scene
- `GET /api/scenes/:id` – get scene graph (JSON/GLTF)
- `PUT /api/scenes/:id` – save scene data

## Assets

- `POST /api/assets` – upload an asset (multipart/form-data)
- `GET /api/assets/:id` – download or stream asset
- `GET /api/assets` – query assets by type, tag, project

## AI

- `POST /api/ai/text-to-3d` – submit prompt and options
- `POST /api/ai/generate-texture` – request texture/material
- `POST /api/ai/auto-rig` – upload mesh for rigging
- `POST /api/ai/animate` – create animation from prompt or keyframes
- `GET /api/ai/jobs/:jobId` – job status and results

## Collaboration

- WebSocket endpoint `wss://.../realtime` with events:
  - `join` / `leave`
  - `scene-diff` – broadcast incremental updates
  - `cursor` – user presence

## Import/Export

- `POST /api/import` – import GLTF/OBJ/FBX (file upload)
- `GET /api/export/:sceneId` – export scene to GLTF/OBJ/FBX

## Marketplace

- `GET /api/marketplace/items` – browse assets
- `POST /api/marketplace/items` – upload new item (seller)
- `POST /api/marketplace/purchase` – buy/license asset

## Rendering

- `POST /api/render` – submit render job (scene reference + settings)
- `GET /api/render/:jobId` – retrieve render status or image


> All endpoints return JSON and use standard HTTP status codes. Uploads use signed URLs for direct S3/GCS transfer where possible.

```