# System Architecture

This document gives new teammates an overview of how the **PEC Tracking Online Portal** is structured, deployed, and automatically updated across environments.

## 1. Runtime Architecture (Environments & Data Flow)

**Production (`main`)** is at the top and **Development (`dev`)** is at the bottom. Within each environment, requests flow **left-to-right** (`Frontend` → `Backend` → `Database`) and responses return **right-to-left** (dashed arrows).

```mermaid
flowchart LR
    subgraph ProdEnv["Production Environment (main)"]
        direction LR
        ProdFE["Frontend (Vercel - Prod)"]:::fe
        ProdBE["Backend API (Render - Prod)"]:::be
        ProdDB[("Database (Supabase - Prod)")]:::db

        ProdFE -->|"1. HTTPS Request"| ProdBE
        ProdBE -->|"2. SQL / Auth / Storage"| ProdDB
        ProdDB -.->|"3. Query Result"| ProdBE
        ProdBE -.->|"4. JSON Response"| ProdFE
    end

    subgraph DevEnv["Development Environment (dev)"]
        direction LR
        DevFE["Frontend (Vercel - Dev)"]:::fe
        DevBE["Backend API (Render - Dev)"]:::be
        DevDB[("Database (Supabase - Dev)")]:::db

        DevFE -->|"1. HTTPS Request"| DevBE
        DevBE -->|"2. SQL / Auth / Storage"| DevDB
        DevDB -.->|"3. Query Result"| DevBE
        DevBE -.->|"4. JSON Response"| DevFE
    end

    classDef fe fill:#1e3a5f,stroke:#60a5fa,color:#f8fafc
    classDef be fill:#312e81,stroke:#818cf8,color:#f8fafc
    classDef db fill:#064e3b,stroke:#34d399,color:#f8fafc
```

## 2. Automated CI/CD Pipeline (GitHub)

Pushing to `main` or `dev` on GitHub automatically deploys the frontend, backend, and database migrations for that environment.

```mermaid
flowchart LR
    subgraph GitHub["GitHub Repository"]
        direction TB
        MainBranch["main branch"]:::git
        DevBranch["dev branch"]:::git
    end

    subgraph Actions["GitHub Actions (deploy-supabase.yml)"]
        direction TB
        GHA_Prod["Production DB Job"]:::ci
        GHA_Dev["Development DB Job"]:::ci
    end

    subgraph ProdTargets["Production Targets"]
        direction TB
        ProdFE["Frontend (Vercel - Prod)"]:::fe
        ProdBE["Backend (Render - Prod)"]:::be
        ProdDB[("Database (Supabase - Prod)")]:::db
    end

    subgraph DevTargets["Development Targets"]
        direction TB
        DevFE["Frontend (Vercel - Dev)"]:::fe
        DevBE["Backend (Render - Dev)"]:::be
        DevDB[("Database (Supabase - Dev)")]:::db
    end

    MainBranch -->|"Auto-deploy"| ProdFE
    MainBranch -->|"Auto-deploy"| ProdBE
    MainBranch -->|"Push trigger"| GHA_Prod
    GHA_Prod -->|"supabase db push (migrations only)"| ProdDB

    DevBranch -->|"Auto-deploy"| DevFE
    DevBranch -->|"Auto-deploy"| DevBE
    DevBranch -->|"Push trigger"| GHA_Dev
    GHA_Dev -->|"supabase db push --include-seed"| DevDB

    classDef git fill:#1e293b,stroke:#94a3b8,color:#f8fafc
    classDef ci fill:#334155,stroke:#cbd5e1,color:#f8fafc
    classDef fe fill:#1e3a5f,stroke:#60a5fa,color:#f8fafc
    classDef be fill:#312e81,stroke:#818cf8,color:#f8fafc
    classDef db fill:#064e3b,stroke:#34d399,color:#f8fafc
```

## How It Works

### 1. Two Isolated Environments
We run two completely separate pipelines so changes can be tested in **Development** before reaching **Production**:

| Layer | Development (`dev` branch) | Production (`main` branch) |
| :--- | :--- | :--- |
| **Frontend** | Vercel (Dev deployment) | Vercel (Production deployment) |
| **Backend** | Render (Dev service) | Render (Production service) |
| **Database** | Supabase (Dev project) | Supabase (Production project) |

Each environment has its own URLs, environment variables, and database instance—there is no shared state between them.

### 2. Request Flow (Runtime)
1. **Frontend (Vercel):** Serves the SPA (`app/frontend`, with client-side routing configured in [vercel.json](file:///c:/Users/gideon/codespace/pec-tracking-online-portal/vercel.json)).
2. **Backend (Render):** Handles API requests from the frontend (`app/backend`).
3. **Database (Supabase):** Stores application data and manages database migrations (`app/backend/supabase`).

### 3. Automated CI/CD (GitHub)
Pushing commits to either `dev` or `main` on GitHub automatically updates the matching environment:

- **Frontend (Vercel):** Vercel watches `dev` and `main` and automatically builds and deploys the frontend for the corresponding environment.
- **Backend (Render):** Render watches `dev` and `main` and automatically rebuilds and deploys the backend service for the corresponding environment.
- **Database (GitHub Actions -> Supabase):** [.github/workflows/deploy-supabase.yml](file:///c:/Users/gideon/codespace/pec-tracking-online-portal/.github/workflows/deploy-supabase.yml) runs on pushes to `dev` and `main`, links to the target environment's Supabase project, and runs `supabase db push --remote --yes`:
  - On **`dev`**: includes `--include-seed` so seed data is applied alongside migrations.
  - On **`main`**: applies schema migrations only (no seed data).
