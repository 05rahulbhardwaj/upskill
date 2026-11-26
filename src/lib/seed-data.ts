import { supabase } from './supabase'
import type { Priority, CourseStatus } from './types'

interface SeedTrack {
  key: string
  name: string
  emoji: string
  priority: Priority
  sort_order: number
}

interface SeedCourse {
  trackKey: string
  title: string
  provider: string
  status: CourseStatus
  priority: Priority
  estimated_hours: number
  deliverable: string
  phase: 1 | 2 | 3
  modules: string[]
}

const SEED_TRACKS: SeedTrack[] = [
  { key: 'genai', name: 'Generative AI, RAG & Agentic Systems', emoji: '🤖', priority: 'high', sort_order: 1 },
  { key: 'mlops', name: 'MLOps, Cloud & DevOps Infrastructure', emoji: '⚙️', priority: 'high', sort_order: 2 },
  { key: 'sysdesign', name: 'System Design & Technical Product Mgmt', emoji: '📐', priority: 'medium', sort_order: 3 },
  { key: 'governance', name: 'AI Governance, XAI & EU Compliance', emoji: '🛡️', priority: 'medium', sort_order: 4 },
]

const SEED_COURSES: SeedCourse[] = [
  {
    trackKey: 'genai',
    title: 'LangChain & LangGraph for Agentic Workflows',
    provider: 'DeepLearning.AI / LangChain Academy',
    status: 'in_progress',
    priority: 'high',
    estimated_hours: 12,
    deliverable: 'Human-in-the-Loop Job Scout & Application Agent',
    phase: 1,
    modules: [
      'LangGraph State & Graph Fundamentals',
      'Tool Calling & ReAct Agent Loop',
      'Human-in-the-Loop Checkpointing & Interrupts',
      'Multi-Agent Supervisor Pattern',
      'Capstone: Ship Job Scout Agent to GitHub',
    ],
  },
  {
    trackKey: 'genai',
    title: 'Building & Evaluating Advanced RAG Applications',
    provider: 'DeepLearning.AI',
    status: 'backlog',
    priority: 'high',
    estimated_hours: 10,
    deliverable: 'Enterprise Knowledge Base Q&A pipeline with hybrid search & reranking',
    phase: 1,
    modules: [
      'Chunking Strategies & Metadata Filtering',
      'Hybrid Search (BM25 + Dense Embeddings)',
      'Cross-Encoder Reranking',
      'RAG Triad Evaluation (TruLens / Ragas)',
      'Capstone: Enterprise Knowledge Base Q&A',
    ],
  },
  {
    trackKey: 'genai',
    title: 'Vector Databases: Embeddings to Production',
    provider: 'Qdrant / Chroma / Weaviate Docs',
    status: 'backlog',
    priority: 'medium',
    estimated_hours: 8,
    deliverable: 'Benchmark local vs. cloud vector indexing on technical documentation',
    phase: 1,
    modules: [
      'HNSW & Quantization Fundamentals',
      'Local Chroma/Qdrant vs. Cloud Setup',
      'Latency & Recall Benchmarking Script',
    ],
  },
  {
    trackKey: 'genai',
    title: 'Modern Vision-Language Models (SigLIP, DINOv2)',
    provider: 'Hugging Face / Papers',
    status: 'backlog',
    priority: 'medium',
    estimated_hours: 10,
    deliverable: 'Zero-shot / Few-shot visual inspection prototype (upgrading YOLO workflows)',
    phase: 1,
    modules: [
      'DINOv2 Self-Supervised Visual Features',
      'SigLIP Zero-Shot Classification',
      'Few-Shot Defect Detection Prototype',
    ],
  },
  {
    trackKey: 'mlops',
    title: 'Machine Learning Engineering for Production (MLOps)',
    provider: 'DeepLearning.AI',
    status: 'backlog',
    priority: 'high',
    estimated_hours: 20,
    deliverable: 'End-to-end CI/CD pipeline for model retraining, drift detection & serving',
    phase: 2,
    modules: [
      'ML Lifecycle & Data-Centric AI',
      'Automated Training & Experiment Tracking (MLflow)',
      'Data & Concept Drift Monitoring',
      'CI/CD for ML Models with GitHub Actions',
    ],
  },
  {
    trackKey: 'mlops',
    title: 'Docker, Kubernetes & FastAPI Microservices',
    provider: 'TechWorld with Nana / Udemy',
    status: 'backlog',
    priority: 'high',
    estimated_hours: 15,
    deliverable: 'Containerize a multi-service ML inference API with automated health checks',
    phase: 2,
    modules: [
      'Multi-Stage Dockerfiles for Python ML',
      'FastAPI Async Inference & Health Endpoints',
      'Docker Compose Local Stack',
      'Kubernetes Deployments, Services & Probes',
    ],
  },
  {
    trackKey: 'mlops',
    title: 'AWS Certified Machine Learning – Specialty / Associate',
    provider: 'AWS Skill Builder',
    status: 'backlog',
    priority: 'medium',
    estimated_hours: 25,
    deliverable: 'Deploy a serverless inference endpoint + S3 data pipeline',
    phase: 2,
    modules: [
      'S3, Glue & Data Engineering on AWS',
      'SageMaker Training & Serverless Endpoints',
      'IAM, VPC & Security Best Practices',
      'Practice Exams & Serverless Demo',
    ],
  },
  {
    trackKey: 'sysdesign',
    title: 'AI System Design & Architecture Patterns',
    provider: 'ByteByteGo / Designing ML Systems (Chip Huyen)',
    status: 'backlog',
    priority: 'medium',
    estimated_hours: 15,
    deliverable: 'Write 3 architecture decision records (ADRs) for real-world AI systems',
    phase: 3,
    modules: [
      'Streaming vs. Batch Inference Trade-offs',
      'Feature Stores & Caching Layers',
      'ADR 1: Enterprise RAG Architecture',
      'ADR 2: Real-Time Vision Inspection Pipeline',
      'ADR 3: Multi-Tenant LLM Gateway',
    ],
  },
  {
    trackKey: 'sysdesign',
    title: 'Agile & Scrum Product Ownership (PSPO I Prep)',
    provider: 'Scrum.org',
    status: 'backlog',
    priority: 'low',
    estimated_hours: 12,
    deliverable: "Structure your Master's & Working Student projects with sprint backlogs",
    phase: 3,
    modules: [
      'Scrum Framework & Product Owner Accountabilities',
      'Backlog Refinement & Value Maximizing',
      'PSPO I Open Assessments & Mock Tests',
    ],
  },
  {
    trackKey: 'governance',
    title: 'EU AI Act & Enterprise AI Governance Fundamentals',
    provider: 'Linux Foundation / IAPP',
    status: 'backlog',
    priority: 'high',
    estimated_hours: 8,
    deliverable: 'Compliance & risk-assessment checklist for industrial/enterprise AI',
    phase: 3,
    modules: [
      'EU AI Act Risk Tiers (Unacceptable, High, Limited)',
      'Conformity Assessments & Technical Documentation',
      'Industrial AI Compliance Checklist Template',
    ],
  },
  {
    trackKey: 'governance',
    title: 'Explainable AI (XAI) & Model Monitoring',
    provider: 'Coursera / Evidently AI',
    status: 'backlog',
    priority: 'medium',
    estimated_hours: 10,
    deliverable: 'Add SHAP/LIME explainability & drift dashboards to an existing pipeline',
    phase: 3,
    modules: [
      'SHAP Values & Feature Attribution',
      'LIME for Tabular & Vision Models',
      'Evidently AI Drift & Performance Dashboards',
    ],
  },
]

export async function seedUserCurriculum(userId: string): Promise<boolean> {
  const { data: existing } = await supabase
    .from('tracks')
    .select('id')
    .eq('user_id', userId)
    .limit(1)

  if (existing && existing.length > 0) {
    return false
  }

  const trackIdMap: Record<string, string> = {}

  for (const t of SEED_TRACKS) {
    const { data: trackRow, error } = await supabase
      .from('tracks')
      .insert({
        user_id: userId,
        name: t.name,
        emoji: t.emoji,
        priority: t.priority,
        sort_order: t.sort_order,
      })
      .select('id')
      .single()

    if (error) throw error
    trackIdMap[t.key] = trackRow.id
  }

  for (let i = 0; i < SEED_COURSES.length; i++) {
    const c = SEED_COURSES[i]
    const { data: courseRow, error: courseErr } = await supabase
      .from('courses')
      .insert({
        user_id: userId,
        track_id: trackIdMap[c.trackKey],
        title: c.title,
        provider: c.provider,
        status: c.status,
        priority: c.priority,
        estimated_hours: c.estimated_hours,
        logged_hours: 0,
        deliverable: c.deliverable,
        phase: c.phase,
        sort_order: i + 1,
        notes: [
          {
            id: crypto.randomUUID(),
            type: 'heading',
            content: 'Key Takeaways & Architecture Notes',
          },
          {
            id: crypto.randomUUID(),
            type: 'text',
            content: `Target Deliverable: ${c.deliverable}`,
          },
        ],
      })
      .select('id')
      .single()

    if (courseErr) throw courseErr

    if (c.modules.length > 0) {
      const moduleRows = c.modules.map((title, idx) => ({
        course_id: courseRow.id,
        title,
        completed: false,
        sort_order: idx + 1,
      }))
      const { error: modErr } = await supabase.from('modules').insert(moduleRows)
      if (modErr) throw modErr
    }
  }

  return true
}
