# 🚀 Upskilling Roadmap & Course Tracker (GitHub Pages App)

A lightweight, Notion-inspired personal productivity web application designed to organize your career transition into **AI Solutions Architecture, MLOps, RAG, and Technical Product Management**. Designed specifically to be built as a single-page static app and hosted for free on **GitHub Pages (`username.github.io`)**.

---

## 1. Core Architecture & Tech Stack (Zero-Backend)

Because GitHub Pages only hosts static files (HTML, CSS, JavaScript), the application is designed as a **local-first, zero-backend single-page application (SPA)** with full offline persistence and JSON backup/sync.

* **Core Stack:** Single-file HTML5 + Vanilla JavaScript (ES6+) + Tailwind CSS (via CDN) + Lucide Icons.
* **Data Persistence:** `localStorage` for instant automatic saving, paired with **Export/Import JSON** buttons so you can back up your roadmap directly to your GitHub repository or transfer across devices.
* **Markdown & Rich Text Support:** Lightweight inline editing for course notes, key takeaways, and project links.
* **Aesthetic:** Clean Notion-inspired minimalist UI (Light & Dark mode toggle, clean typography, subtle borders, pill badges, and smooth progress bars).

---

## 2. Key Notion-Style Features

1. **Multi-View Workspace Switcher:**
   * **📋 Board View (Kanban):** Drag-and-drop or quick-move courses across stages: `Backlog`, `In Progress`, `Hands-On Project`, and `Completed`.
   * **📅 Timeline / Roadmap View:** Phased 12-week Master's semester breakdown (Phase 1: Foundations & RAG, Phase 2: MLOps & Deployment, Phase 3: AI Governance & System Design).
   * **📊 Table / Database View:** Filterable by Track, Priority (`High`, `Medium`, `Low`), Estimated Hours, and Certification status.
2. **Master Progress & Weekly Study Planner:**
   * Top KPI dashboard showing overall completion %, total hours logged, and active weekly focus goals (balanced around your 20 hrs/week Working Student + Master's schedule).
3. **Course & Module Detail Drawer (Slide-over Panel):**
   * Clicking any course opens a Notion-style page drawer with:
     * **Metadata Properties:** Track, Platform (Coursera, DeepLearning.AI, Udemy, YouTube), Target Date, GitHub Repo Link.
     * **Syllabus Checklist:** Interactive sub-tasks/modules that automatically calculate the course's completion percentage.
     * **Actionable Capstone Deliverable:** Every course must link to a tangible proof-of-work artifact (e.g., a GitHub repo or architecture diagram) rather than just passive video watching.
4. **JSON Backup & GitHub Sync Workflow:**
   * One-click **"Export State (JSON)"** and **"Import State"** so your progress is portable and version-controlled.

---

## 3. Pre-Loaded Curriculum & Upskilling Tracks

Your roadmap is tailored to bridge your **5.5 years of Python & Computer Vision production experience** into **AI Orchestration, MLOps, RAG, and Solutions Architecture** for the German market.

### Track A: Generative AI, RAG & Agentic Systems (Priority 1)
*Bridging your Python/FastAPI pipeline background into modern enterprise LLM applications.*

| Course / Resource | Provider | Target Deliverable (Proof of Work) | Est. Hours |
| :--- | :--- | :--- | :--- |
| **LangChain & LangGraph for Agentic Workflows** | DeepLearning.AI / LangChain Academy | Build your Human-in-the-Loop Job Scout & Application Agent | 12 hrs |
| **Building & Evaluating Advanced RAG Applications** | DeepLearning.AI | Enterprise Knowledge Base Q&A pipeline with hybrid search & reranking | 10 hrs |
| **Vector Databases: Embeddings to Production** | Qdrant / Chroma / Weaviate Docs | Benchmark local vs. cloud vector indexing on technical documentation | 8 hrs |
| **Modern Vision-Language Models (SigLIP, DINOv2)** | Hugging Face / Papers | Zero-shot / Few-shot visual inspection prototype (upgrading YOLO workflows) | 10 hrs |

### Track B: MLOps, Cloud & DevOps Infrastructure (Priority 1)
*Formalizing your edge deployment experience into scalable cloud-native ML engineering.*

| Course / Resource | Provider | Target Deliverable (Proof of Work) | Est. Hours |
| :--- | :--- | :--- | :--- |
| **Machine Learning Engineering for Production (MLOps)** | DeepLearning.AI | End-to-end CI/CD pipeline for model retraining, drift detection & serving | 20 hrs |
| **Docker, Kubernetes & FastAPI Microservices** | TechWorld with Nana / Udemy | Containerize a multi-service ML inference API with automated health checks | 15 hrs |
| **AWS Certified Machine Learning – Specialty / Associate** | AWS Skill Builder | Deploy a serverless inference endpoint + S3 data pipeline | 25 hrs |

### Track C: System Design & Technical Product Management (Priority 2)
*Packaging your client discovery, requirement drafting, and cross-team leadership into formal frameworks.*

| Course / Resource | Provider | Target Deliverable (Proof of Work) | Est. Hours |
| :--- | :--- | :--- | :--- |
| **AI System Design & Architecture Patterns** | ByteByteGo / Designing ML Systems (Chip Huyen) | Write 3 architecture decision records (ADRs) for real-world AI systems | 15 hrs |
| **Agile & Scrum Product Ownership (PSPO I Prep)** | Scrum.org | Structure your Master's & Working Student projects with sprint backlogs | 12 hrs |

### Track D: AI Governance, Explainability & EU Compliance (Priority 2)
*High-value differentiator specifically for German and European enterprise employers.*

| Course / Resource | Provider | Target Deliverable (Proof of Work) | Est. Hours |
| :--- | :--- | :--- | :--- |
| **EU AI Act & Enterprise AI Governance Fundamentals** | Linux Foundation / IAPP | Compliance & risk-assessment checklist for industrial/enterprise AI | 8 hrs |
| **Explainable AI (XAI) & Model Monitoring** | Coursera / Evidently AI | Add SHAP/LIME explainability & drift dashboards to an existing pipeline | 10 hrs |

---

## 4. Recommended 12-Week Execution Plan

* **Weeks 1–4 (Immediate Impact):** Complete **LangGraph Agents** + **Advanced RAG**. Ship your Job Search Agent and add it to your CV.
* **Weeks 5–8 (Production & Cloud):** Complete **Docker/FastAPI Microservices** + **MLOps Foundations**. Containerize and deploy a full-stack AI demo.
* **Weeks 9–12 (Architecture & EU Readiness):** Study **AI System Design** + **EU AI Act / Explainable AI**. Prepare for full-time/thesis conversion interviews in Germany.

---

## 5. GitHub Pages (`github.io`) Deployment Guide

1. **Create Repository:** On GitHub, create a new public repository named `upskilling-roadmap` (or `<your-username>.github.io` for your root domain).
2. **Add Single-File App:** Place the generated `index.html` (containing the complete Notion-style app + pre-loaded roadmap JSON) in the root folder.
3. **Enable GitHub Pages:**
   * Go to **Settings → Pages**.
   * Under **Build and deployment**, select **Deploy from a branch**.
   * Choose `main` branch and `/ (root)` folder, then click **Save**.
4. **Access Live App:** Within 60 seconds, your personal Notion-style tracker will be live at `https://<your-username>.github.io/upskilling-roadmap/`.

---

## 6. Next Step: Generate the Application Code

When you are ready, ask me to **"Build the single-file `index.html` for this Notion upskilling app"** and I will generate the complete, interactive web application pre-populated with all the courses and tracks above.