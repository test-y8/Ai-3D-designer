# Database Schema

A relational PostgreSQL schema for core entities.

## Users

| Column        | Type          | Notes                          |
|---------------|---------------|--------------------------------|
| id            | UUID (PK)     |                                        |
| email         | VARCHAR(255)  | unique, indexed                 |
| password_hash | TEXT          | salted hash                     |
| name          | VARCHAR(100)  |                                |
| created_at    | TIMESTAMP     | default now()                  |
| updated_at    | TIMESTAMP     |                                |

## Projects

| Column        | Type          | Notes                          |
|---------------|---------------|--------------------------------|
| id            | UUID (PK)     |                                |
| owner_id      | UUID (FK users)|                                |
| title         | VARCHAR(255)  |                                |
| description   | TEXT          |                                |
| visibility    | ENUM('private','workspace','public') |   |
| created_at    | TIMESTAMP     | default now()                  |
| updated_at    | TIMESTAMP     |                                |

## Scenes

Each project can have multiple scenes or versions.

| Column        | Type          | Notes                          |
|---------------|---------------|--------------------------------|
| id            | UUID (PK)     |                                |
| project_id    | UUID (FK projects)|                            |
| name          | VARCHAR(255)  |                                |
| scene_data    | JSONB         | serialized GLTF / internal format |
| created_at    | TIMESTAMP     | default now()                  |
| updated_at    | TIMESTAMP     |                                |

## Assets

| Column        | Type          | Notes                          |
|---------------|---------------|--------------------------------|
| id            | UUID (PK)     |                                |
| project_id    | UUID (FK projects)|                            |
| user_id       | UUID (FK users) | uploaded by                    |
| type          | VARCHAR(50)   | 'mesh','texture','material', etc |
| metadata      | JSONB         | tags, prompt, license          |
| storage_path  | TEXT          | object store key               |
| created_at    | TIMESTAMP     | default now()                  |

## Collaboration Sessions

| Column        | Type          | Notes                          |
|---------------|---------------|--------------------------------|
| id            | UUID (PK)     |                                |
| scene_id      | UUID (FK scenes)|                             |
| session_data  | JSONB         | CRDT document or diff history  |
| last_active   | TIMESTAMP     |                                |

## Jobs

Tracks background tasks for AI and rendering.

| Column        | Type          | Notes                          |
|---------------|---------------|--------------------------------|
| id            | UUID (PK)     |                                |
| type          | VARCHAR(50)   | 'ai-text2mesh','render' etc    |
| status        | ENUM('queued','running','complete','failed') |        |
| payload       | JSONB         | parameters                     |
| result_path   | TEXT          | pointer to output asset        |
| created_at    | TIMESTAMP     | default now()                  |
| updated_at    | TIMESTAMP     |                                |


> Additional tables: marketplace items, licensing, comments, version history.

```