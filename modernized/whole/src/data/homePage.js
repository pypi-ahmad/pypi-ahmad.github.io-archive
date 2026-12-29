// Skills retains its existing evidence selection; Home uses the compact metrics below.
export const homePageData = {
  hero: {
    eyebrow: "Ahmad Mujtaba · Gurugram, India",
    title: "Production AI Engineer building healthcare and document AI systems.",
    introduction:
      "At Deloitte, I took healthcare and insurance AI pipelines from design through production deployment, including prior authorization. At Cognizant, I modernized automotive warranty systems using machine learning, NLP, and cloud automation.",
  },
  outcomes: [
    {
      metric: "38% to 80%",
      label: "Browser task completion",
      context: "Deloitte: measured across the same 200-task internal evaluation.",
      contribution:
        "I worked on Milvus retrieval, reranking, and failure-aware routing.",
    },
    {
      metric: "~40% lower",
      label: "Browser-agent prompt-token use",
      context: "Measured in an internal evaluation.",
      contribution:
        "I worked on accessibility-tree snapshots and compressed observations.",
    },
    {
      metric: "80–81% to 92%+",
      label: "Structured-extraction accuracy",
      context: "Deloitte: improved extraction accuracy from 80–81% to 92%+ in internal evaluation.",
      contribution:
        "I worked on multi-pass extraction, confidence-aware retries, and routing.",
    },
    {
      metric: "90% to 99%",
      label: "Policy-entity extraction accuracy",
      context: "Measured on the same internal benchmark.",
      contribution:
        "I worked on prompt iteration, canonical comparison, and evaluation.",
    },
    {
      metric: "95%+",
      label: "Fax-classification accuracy",
      context: "Measured across 500-file bulk batches in an internal evaluation.",
      contribution:
        "I worked on Azure Databricks classification and routing for fax intake.",
    },
  ],
  method:
    "I start by researching existing solutions and comparing model quality and cost. I review early results manually and regression-test changes, grounding outputs in source evidence and monitoring the system in use.",
  workAreas: [
    {
      title: "Agentic systems",
      description:
        "Stateful tool use, approval gates, memory, retries, and explicit failure handling.",
      proof: { label: "Example: LangGraph healthcare workflow", href: "/experience#healthcare-integrity" },
    },
    {
      title: "Retrieval & document AI",
      description:
        "Hybrid retrieval, multimodal extraction, typed outputs, citations, and human review.",
      proof: { label: "Example: prior-authorization pipeline", href: "/experience#prior-authorization" },
    },
    {
      title: "Evaluation & reliability",
      description:
        "Fixed benchmarks, comparison loops, confidence logic, regression checks, and observability.",
      proof: { label: "Example: prompt optimizer", href: "/projects#self-improving-prompt-optimizer" },
    },
    {
      title: "Model adaptation & delivery",
      description:
        "LoRA/QLoRA workflows, schema-first services, reproducible environments, and deployment controls.",
      proof: { label: "Example: LoRA Fine-tune Studio", href: "/projects#lora-fine-tune-studio" },
    },
  ],
  closing: {
    title: "Discuss a production AI role or project.",
    description:
      "I’m open to remote-first production AI engineering roles and to focused consulting projects.",
  },
};

export const homeMetrics = [
  { value: "92%+", label: "Extraction accuracy", context: "Prior authorization · improved from 80–81%", sourceLabel: "Structured-extraction accuracy", href: "/experience#prior-authorization" },
  { value: "95%+", label: "Fax classification", context: "Evaluated in 500-file batches", sourceLabel: "Fax-classification accuracy", href: "/experience#prior-authorization" },
  { value: "80%", label: "Browser task completion", context: "200-task evaluation · improved from 38%", sourceLabel: "Browser task completion", href: "/experience#computer-use" },
  { value: "88%", label: "Warranty-classifier recall", context: "Improved from 79%", sourceLabel: "Warranty-classifier recall", href: "/experience#warranty-processing" },
];

export const featuredProfessionalProjects = [
  {
    id: "prior-authorization", company: "Deloitte", title: "Prior-authorization document processing",
    summary: "A production pipeline on Azure Databricks: classify healthcare faxes, generate Markdown with Azure Content Understanding, then extract and validate structured fields with Azure OpenAI.",
    contribution: "I split related fields across seven extraction calls. I also designed confidence-aware four-pass extraction, retries, and validation. Grouping fields and running multiple passes are separate parts of the approach.",
  },
  {
    id: "computer-use", company: "Deloitte", title: "Computer-use and multi-agent reasoning",
    summary: "Milvus retrieval and reranking combined with Playwright MCP browser observations to support multi-agent reasoning.",
    contribution: "I contributed retrieval and failure-aware routing, and built accessibility-tree and compressed-vision context. Task completion and prompt-token use were evaluated as separate outcomes.",
  },
  {
    id: "warranty-processing", company: "Cognizant", title: "Warranty classification and NLP processing",
    summary: "Improvements to an existing warranty system that connects Random Forest classification, NLP processing, and operational dashboards, with recall guiding model evaluation.",
    contribution: "I retrained and tuned Random Forest, compared XGBoost, and built dashboards. Conversational Language Understanding (CLU) calls remained in FastAPI; separate processing was offloaded through Blob Storage to Azure Functions.",
  },
];
