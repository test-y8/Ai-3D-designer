# System Architecture

This document describes the high-level architecture for the browser-based 3D creation platform.

## Overview

The system is divided into several cooperating layers:

- **Frontend** – a React-based single-page application running entirely in the browser. It uses Three.js (or Babylon.js) for real-time WebGL/WebGPU rendering and implements the UI and tools familiar from Blender.
- **Backend API** – a Node.js (Express) or Python (FastAPI) server providing REST/GraphQL endpoints for project management, asset storage, AI requests, and collaboration.
- **AI Services** – a set of microservices or serverless functions that run/host AI models for text-to-3D, texture generation, rigging, animation, and scene composition. They may leverage third-party APIs or open-source models deployed on GPU clusters.
- **Rendering Farm** – GPU-backed cloud infrastructure for heavy offline renders, baking, or real-time streams to low-power clients.
- **Database & Storage** – a scalable database (PostgreSQL/Firestore) for user data, projects, assets, and a blob store (S3) for large files.
- **Real-time Collaboration** – a scalable WebSocket service (e.g. using Yjs/Automerge CRDT) that synchronizes scene graphs across clients, broadcasts presence cursors, resolves conflicts automatically, and can optionally leverage WebRTC for peer‑to‑peer data channels.
- **Asset Marketplace / Library** – a catalog service for browsing/purchasing pre-made assets, integrated into the frontend.


## Architecture Diagram

```mermaid
flowchart TD
    subgraph Client
        A[Browser
        React + Three.js
        Panels & Viewport
        ]
    end

    subgraph Backend
        B1[API Server
        Node/Express or FastAPI]
        B2[Real-time Server
        WebSocket / CRDT]
        B3[AI Gateway
        (proxy to AI models)]
    end

    subgraph Cloud
        C1[Database
        PostgreSQL / NoSQL]
        C2[Blob Storage
        S3/GCS]
        C3[GPU Cluster
        Rendering & AI]
    end

    A -->|REST/GraphQL| B1
    A -->|WebSocket| B2
    B1 --> C1
    B1 --> C2
    B1 --> B3
    B3 --> C3
    B2 --> C1
    B1 -->|trigger jobs| C3
    C3 --> C2

    classDef cloud fill:#f9f,stroke:#333,stroke-width:2px;
    class C1,C2,C3 cloud
``` 

> **Note:** the real-time server could be co-located with the API server or implemented using a managed service like Firebase Realtime Database.


## Component Responsibilities

1. **Frontend**
   - Viewport rendering, object manipulation, scene graph.
   - Asset browser, timeline, UI panels.
   - Offline caching and project serialization (GLTF).
   - Collaborate via WebSocket events.

2. **API Server**
   - User authentication and authorization (OAuth/SSO).
   - CRUD for projects, scenes, assets, and marketplace items.
   - Orchestration of AI requests and rendering jobs.
   - Import/export endpoints for GLTF/OBJ/FBX.

3. **AI Gateway**
   - Queueing and scheduling of AI tasks.
   - Interfaces to proprietary/OSS models.
   - Caching of generated assets.

4. **Rendering Farm**
   - Heavy-duty rendering jobs (cycles, path tracing).
   - Streaming rendered frames back to client or storing them.

5. **Database & Storage**
   - Schema design (see docs/db_schema.md).
   - Static asset storage and CDN integration.

6. **Real-time Collab**
   - Session management, conflict resolution.
   - Broadcast of scene diffs.


## Technology Options

- **Graphics:** Three.js, Babylon.js, regl, or your own WebGPU engine; WebAssembly for custom shaders or physics.
- **UI:** React + Zustand/Recoil for state, TypeScript.
- **Backend:** Node.js + Express/Koa or Python + FastAPI with Pydantic.
- **AI:** Hugging Face inference endpoints, custom TensorFlow/PyTorch services, or third-party AI providers.
- **Data:** PostgreSQL with PostGIS for spatial queries, Redis for caching.
- **Collaborative:** Yjs or Automerge for CRDTs, Socket.IO or WebRTC.
- **Auth:** JWT, OAuth, or Auth0.

## Advanced and Future Features

Beyond the core platform, the system can evolve by integrating a wide array of advanced capabilities:

- **Physics & Simulation** – GPU‑accelerated fluids, cloth, rigid bodies, particle systems and real‑time solvers via WASM (Ammo.js, Oimo).
- **Scripting & Plugin API** – Python/JavaScript scripting environment, sandboxed add‑ons that register tools, panels, renderers, AI connectors, and marketplace extensions.
- **Modeling & Sculpting** – subdivision surface editing, N‑Gon modeling, sculpt brushes, retopology workflows, UV unwrapping and texture painting directly in browser.
- **Shader/Material Editor** – node‑based graph for PBR, custom GLSL/WGSL shaders, live preview in viewport.
- **Custom Renderers** – support for path‑tracing, volumetrics, ray‑marching, cloud‑render presets and back‑end pluggable render engines.
- **Cross‑Platform Output** – export to WebXR/VR/AR, mobile‑friendly formats, engine‑specific packages (Unity, Unreal, glTF).
- **Live‑Streaming & Collaboration Enhancements** – built‑in screen‑cast, voice/video chat, project versioning, team calendars and notifications.
- **Asset Marketplace & Gamification** – upload, sell, rate models, challenges, user profiles, achievements and portfolio features.
- **Security & Enterprise** – MFA, end‑to‑end encryption of projects, API abuse detection, configurable network policies for enterprise deployments.
- **Analytics & Onboarding** – usage telemetry, interactive tutorials, AI assistant for guided workflows and optimization suggestions.

These features can be developed incrementally as separate modules or services, prioritizing areas that deliver the highest impact to users while maintaining the scalable microservices architecture described above.


```