import type { Portfolio } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE ONE FILE TO EDIT.
 *  Every section, the command palette and the terminal read from here.
 *
 *  `null` = not provided yet. The UI hides it or shows "coming soon".
 *  Search for "TODO" to find everything still waiting on real details.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const portfolio: Portfolio = {
  profile: {
    name: "Pratham Dhanawade",
    firstName: "Pratham",
    initials: "PD",
    roles: ["AI Engineer", "AI Automation Builder", "Full-Stack AI Developer"],
    headline: ["Building *Intelligence.*", "Automating Possibilities."],
    intro:
      "I'm Pratham — an AI Engineer and Automation Builder focused on building intelligent applications, AI-powered workflows and useful software products.",
    availability: {
      open: true,
      label: "Open to new opportunities",
    },
    email: "dhanawadepratham@gmail.com",
    socials: {
      github: "https://github.com/PrathamDhanawade",
      linkedin: "https://www.linkedin.com/in/prathamdhanawade",
    },
    resumeUrl: null, // Optional: put resume.pdf in /public and set "/resume.pdf"
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    seo: {
      title: "Pratham Dhanawade — AI Engineer & Automation Builder",
      description:
        "AI Engineer, AI Automation Builder and Full-Stack AI Developer building intelligent applications, RAG systems, AI-powered workflows and practical software products.",
      keywords: [
        "Pratham Dhanawade",
        "AI Engineer",
        "AI Automation",
        "Full-Stack AI Developer",
        "RAG",
        "LLM",
        "MCP",
        "FastAPI",
        "pgvector",
        "Python automation",
      ],
    },
  },

  about: {
    title: "A little about what I *build.*",
    paragraphs: [
      "I'm a computer engineer who combines software development, artificial intelligence, automation and creative problem-solving — with a background that runs from engineering to creative technology and data analytics.",
      "Today my focus is building practical AI-powered applications, automating repetitive workflows with AI and Python, and developing full-stack products with AI built in. I like taking a messy, manual process and turning it into a system that simply works.",
    ],
    principles: [
      {
        title: "Build, don't just experiment",
        body: "A prototype is a starting point. I push ideas until they are usable software.",
      },
      {
        title: "Problem first",
        body: "Start from the workflow that hurts, then choose the model, tools and stack that fit it.",
      },
      {
        title: "AI-assisted development",
        body: "I use AI coding workflows as a force multiplier in how I design, write and test software — not as a shortcut around understanding it.",
      },
      {
        title: "Complex → simple",
        body: "Good automation hides complexity. The person using it should only see the result.",
      },
      {
        title: "Adapt fast",
        body: "The AI landscape moves weekly. I learn new tools and agentic workflows by shipping something real with them.",
      },
    ],
    facts: [
      { label: "Now", value: "AI/ML & Automation Intern" },
      { label: "Focus", value: "RAG · Agents · Automation" },
      { label: "Degree", value: "B.E. Computer Engineering" },
      { label: "Also", value: "Data Science & Analytics" },
    ],
  },

  projects: [
    {
      slug: "contextos",
      index: "01",
      title: "ContextOS",
      tagline: "An AI-powered context and memory system.",
      category: "AI Engineering · RAG",
      status: null,
      year: null,
      featured: true,
      summary:
        "Ingests PDFs, retrieves evidence with vector and keyword search, and keeps long-term and episodic memory that AI tools can search over MCP. Includes an evaluation suite comparing vector, hybrid RRF and reranked retrieval.",
      stack: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Supabase",
        "pgvector",
        "Groq",
        "RAG",
        "Embeddings",
        "Semantic Search",
        "MCP",
      ],
      features: [
        "PDF ingestion & document retrieval",
        "Vector & keyword search",
        "Evidence inspection",
        "Retrieval evaluation: vector vs hybrid RRF vs reranked",
        "Long-term & episodic memory",
        "Knowledge graph of entities",
        "MCP-based context search",
      ],
      metrics: [
        {
          label: "Recall@1",
          value: "77.8% → 88.9%",
          note: "vector vs hybrid RRF retrieval, on a 9-query evaluation set",
        },
      ],
      overview:
        "ContextOS is a retrieval and memory layer for AI applications. It turns documents and past interactions into searchable context, so a model can answer with the right evidence instead of starting from zero every time.",
      problem:
        "LLMs only know what fits in their prompt. Useful knowledge is scattered across documents and past sessions, and a single retrieval method often returns passages that are close, but not the right ones.",
      solution:
        "A FastAPI service that ingests PDFs into PostgreSQL with pgvector on Supabase, retrieves with vector and keyword search and shows the evidence behind each answer, keeps long-term and episodic memory plus a knowledge graph of entities, and exposes all of it to AI clients over MCP.",
      architecture: [
        { label: "Ingest", detail: "PDFs are parsed and prepared for indexing." },
        { label: "Embed", detail: "Content is converted to embeddings for vector search." },
        { label: "Store", detail: "PostgreSQL with pgvector, hosted on Supabase, holds vectors and metadata." },
        { label: "Retrieve", detail: "Vector search with a keyword fallback finds the relevant passages." },
        { label: "Inspect", detail: "The passages, memories and graph relationships behind an answer can be inspected." },
        { label: "Remember", detail: "Long-term and episodic memory, plus a knowledge graph linking related entities." },
        { label: "Serve", detail: "Context search is exposed to AI clients over MCP; Groq powers LLM inference." },
      ],
      implementation: [
        "Python + FastAPI service layer over PostgreSQL, Supabase and pgvector.",
        "PDF ingestion pipeline with embeddings for vector search.",
        "Live retrieval that uses vector search with a keyword fallback.",
        "Context Inspector that shows the passages, memories and relationships behind an answer.",
        "Long-term and episodic memory, and a knowledge graph of relationships between entities.",
        "MCP-based context search so AI tools can query ContextOS directly.",
        "Evaluation suite comparing vector, hybrid (Reciprocal Rank Fusion) and reranked retrieval. Hybrid raised Recall@1 from 77.8% to 88.9% on a 9-query set; reranking added latency without improving it further. Hybrid is not yet wired into live chat.",
      ],
      links: { repo: "https://github.com/PrathamDhanawade/Contextos", demo: null },
      preview: "context",
    },
    {
      slug: "stock-market-video-automation",
      index: "02",
      title: "Stock Market Video Automation",
      tagline: "Market data in, finished After Effects videos out — automatically.",
      category: "Automation · Media pipelines",
      status: null,
      year: null,
      summary:
        "An automated workflow that pulls stock market data from websites, populates Adobe After Effects templates with it and renders the videos — removing repetitive production work.",
      stack: ["Python", "After Effects", "APIs", "Automation"],
      features: [
        "Stock market data from the web",
        "Automatic data integration",
        "After Effects template population",
        "Automated rendering",
      ],
      overview:
        "A production workflow that turns live stock market data into ready-to-publish videos. Python handles the data and drives Adobe After Effects templates, so a video that used to need manual editing is produced end to end by the pipeline.",
      problem:
        "Data-driven market videos are repetitive to make: someone has to collect the latest figures, type them into templates and render each video by hand, every time.",
      solution:
        "A Python workflow that gathers the market data, maps it onto After Effects templates and triggers rendering — automating data integration, template population and rendering in one pass.",
      architecture: [
        { label: "Collect", detail: "Stock market data is gathered from websites and APIs." },
        { label: "Integrate", detail: "Python cleans and structures the data for the template." },
        { label: "Populate", detail: "The data fills the dynamic fields of Adobe After Effects templates." },
        { label: "Render", detail: "Videos are rendered automatically, ready to publish." },
      ],
      implementation: [
        "Python scripts collect stock market data from websites and APIs.",
        "Data is mapped onto Adobe After Effects templates automatically.",
        "Rendering is automated, removing the repetitive manual production steps.",
      ],
      links: { repo: null, demo: null },
      preview: "automation",
    },
    {
      slug: "sign-language-to-speech",
      index: "03",
      title: "Sign Language to Speech",
      tagline: "Recognising sign language gestures to bridge communication.",
      category: "Computer Vision · Deep Learning",
      status: null,
      year: null,
      summary:
        "A Python and TensorFlow machine-learning project that recognises sign language gestures from images with a trained deep learning model, and converts them into speech.",
      stack: ["Python", "TensorFlow", "Machine Learning", "Computer Vision"],
      features: ["Gesture recognition from images", "Deep learning classifier", "Gesture-to-speech output"],
      overview:
        "A machine-learning project designed to help bridge communication between sign language users and people who don't know sign language.",
      problem:
        "Conversations between people who sign and people who don't understand sign language often depend on an interpreter being present.",
      solution:
        "A deep learning model trained with TensorFlow classifies hand gestures in images; each recognised gesture is turned into output that can be spoken aloud.",
      architecture: [
        { label: "Input", detail: "An image of a hand gesture is provided to the system." },
        { label: "Classify", detail: "A trained TensorFlow deep learning model predicts the gesture." },
        { label: "Translate", detail: "The predicted gesture is mapped to its meaning as text." },
        { label: "Speak", detail: "The result is converted to speech." },
      ],
      implementation: [
        "Built in Python with TensorFlow.",
        "Trained deep learning model that classifies hand gestures from images.",
      ],
      links: { repo: null, demo: null, repoPending: true }, // TODO: add repository URL
      preview: "vision",
    },
    {
      slug: "fleet-management-dashboard",
      index: "04",
      title: "Fleet Management Dashboard",
      tagline: "An interactive Power BI dashboard for fleet operations.",
      category: "Data Analytics · Power BI",
      status: null,
      year: null,
      summary:
        "An interactive dashboard for fleet management and operational data analysis — data cleaned and prepared with Python, then visualised in Power BI with KPIs and charts.",
      stack: ["Power BI", "Excel", "Python", "Pandas", "NumPy"],
      features: ["KPIs & charts", "Interactive reporting", "Data cleaning & preparation", "Operational insights"],
      overview:
        "A Power BI dashboard that brings fleet and operational data together in one place, with KPIs and charts that make performance easy to read and explore.",
      problem: "Raw fleet and operational data is hard to act on when it lives in spreadsheets with no clear view of what is changing.",
      solution:
        "Clean and prepare the data with Python, Pandas and NumPy, then present it in an interactive Power BI dashboard with KPIs, charts and data-driven reporting.",
      architecture: [
        { label: "Source", detail: "Fleet and operational data, prepared in Excel." },
        { label: "Clean", detail: "Python, Pandas and NumPy clean and prepare the data." },
        { label: "Model", detail: "The data is structured for reporting in Power BI." },
        { label: "Visualise", detail: "Interactive KPIs and charts surface the insights." },
      ],
      implementation: [
        "Data cleaning and preparation with Python, Pandas and NumPy.",
        "Interactive Power BI dashboard with KPIs, charts and data-driven reporting.",
        // TODO: add screenshots to /public/projects and list them in `images`.
      ],
      links: { repo: null, demo: null, repoPending: true }, // TODO: GitHub link
      preview: "analytics",
      images: [],
    },
  ],

  skills: [
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      description: "Models, data and the retrieval techniques that make LLMs useful.",
      skills: [
        "Python",
        "TensorFlow",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "Generative AI",
        "LLMs",
        "RAG",
        "Vector Search",
        "Embeddings",
      ],
    },
    {
      id: "ai-engineering",
      title: "AI Engineering & Automation",
      description: "Connecting models to tools so they can take real actions.",
      skills: [
        "LangChain",
        "LangGraph",
        "MCP",
        "Agentic workflows",
        "Python automation",
        "Workflow automation",
        "AI-assisted development",
      ],
    },
    {
      id: "full-stack",
      title: "Full-Stack Development",
      description: "Interfaces and services that put AI in front of people.",
      skills: ["React", "Next.js", "Node.js", "FastAPI", "REST APIs"],
    },
    {
      id: "databases",
      title: "Databases & Tools",
      description: "Where the data and vectors live, and how the work ships.",
      skills: ["PostgreSQL", "pgvector", "Supabase", "MongoDB", "Git", "GitHub"],
    },
    {
      id: "data",
      title: "Data & Analytics",
      description: "Turning raw numbers into decisions.",
      skills: ["SQL", "Power BI", "Tableau", "Excel", "Data cleaning", "Data analysis", "Data visualisation"],
    },
    {
      id: "creative",
      title: "Creative Technology",
      description: "Where automation meets media production.",
      skills: ["After Effects", "Premiere Pro", "Photoshop", "Illustrator", "Blender", "AI image & video generation"],
    },
  ],

  journey: [
    {
      kind: "Work",
      title: "AI/ML & Automation Engineering Intern",
      organization: "AI NXT Technovations",
      period: "Nov 2026 — Present",
      current: true,
      description: "Building AI-powered applications and practical automation as part of a three-month internship.",
      highlights: [
        "Developing AI-powered applications using Claude and AI-assisted coding workflows.",
        "Integrating AI capabilities into applications and exploring AI automation to build practical solutions.",
        "Application development and problem-solving with AI-assisted development tools.",
      ],
    },
    {
      kind: "Work",
      title: "Junior AI Automation & Media Specialist",
      organization: "RangaOne Finance",
      period: "Jul 2026 — Sep 2026",
      description: "Brought AI and Python automation into creative production workflows.",
      highlights: [
        "Python scripting to automate rendering, file handling and repetitive media production tasks.",
        "Worked with AI video generation, image generation and AI voiceover workflows.",
        "Integrated AI tools into production pipelines with Adobe After Effects and Premiere Pro.",
      ],
    },
    {
      kind: "Certification",
      title: "Advanced Diploma in Data Science & Data Analytics",
      organization: "Squad Infotech, Thane",
      period: "Jun 2023 — Jul 2024",
      description: "Formal training in data science and data analytics.",
      highlights: [],
    },
    {
      kind: "Education",
      title: "B.E. in Computer Engineering",
      organization: "Terna Engineering College, Navi Mumbai · University of Mumbai",
      period: "2021 — 2025",
      description: "Foundations in programming, data structures, databases and software engineering.",
      highlights: [],
    },
  ],
};

export const { profile, about, projects, skills, journey } = portfolio;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Projects whose stack includes a given skill (case-insensitive). */
export const projectsUsing = (skill: string) =>
  projects.filter((p) => p.stack.some((s) => s.toLowerCase() === skill.toLowerCase()));
