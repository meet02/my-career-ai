export const cursorPayload = {
  site: {
    title: "Meet Aghera — Software Developer",
    domain: "meetaghera.dev",
    description:
      "Back-end Developer (Node.js, NestJS) — 6+ years building microservices, document intelligence, and AI-powered systems.",
    logo: "/assets/logo.svg",
    theme: {
      primary: "#0ea5a4",
      accent: "#0369a1",
      font: "Inter",
    },
    author: {
      name: "Meet Aghera",
      role: "Software Developer — Backend & AI",
      location: "Ahmedabad, India",
      email: "meet.aghera02@gmail.com",
      phone: "+91-8128618862",
    },
    seo: {
      meta_title: "Meet Aghera — Backend Developer (Node.js, NestJS, AI)",
      meta_description:
        "Meet Aghera — Backend developer with 6+ years of experience in Node.js, NestJS, microservices, document intelligence, and AI (LangChain, ChromaDB).",
    },
  },
  pages: [
    {
      route: "/",
      type: "home",
      hero: {
        headline: "Meet Aghera — Software Developer",
        subhead:
          "Back-end Developer • Microservices • Document Intelligence • AI & LLMs",
        cta_primary: { text: "Chat about my resume", href: "/chat" },
        cta_secondary: { text: "View Projects", href: "/projects" },
        portrait: "/assets/portrait.png",
      },
      sections: [
        {
          type: "highlights",
          items: [
            "6+ years experience",
            "Node.js / NestJS",
            "Microservices & Event-driven systems",
            "LangChain & ChromaDB",
          ],
        },
        { type: "skills_preview", limit: 6 },
      ],
    },
    {
      route: "/about",
      type: "about",
      title: "About Me",
      content_markdown:
        "Results-driven Back-end Developer with 6+ years of experience in designing, developing, and maintaining scalable web applications. Expertise in Node.js, NestJS, MongoDB, and microservices architecture. Skilled in AWS, CI/CD (Jenkins, CircleCI), and system optimization. Adept at delivering robust, secure, and high-performance solutions in agile environments. (Source: CV).",
    },
    {
      route: "/projects",
      type: "projects",
      title: "Projects",
      projects: [
        {
          id: "stact-ai",
          title: "Stact AI — Risk Management Platform",
          summary:
            "AI-driven risk management platform using NestJS microservices, LangChain, GPT-4, and ChromaDB to extract clauses and enable chat-with-document.",
          role: "Lead Backend Developer / Architect",
          tech_stack: [
            "NestJS",
            "MongoDB",
            "LangChain",
            "GPT-4",
            "ChromaDB",
            "Docker",
            "AWS",
          ],
          features: [
            "Automated extraction of obligations and clauses from contracts",
            "RAG-based Q&A over PDFs",
            "Microservices architecture for scalability",
          ],
          repo: null,
          demo: null,
          images: ["/assets/projects/stact-ai/1.svg"],
        },
        {
          id: "enactify",
          title: "Enactify — Interactive Document Platform",
          summary:
            "Interactive PDF platform with annotations, video embedding, walkthroughs, heatmaps, and Matomo analytics.",
          role: "Backend Developer",
          tech_stack: ["NestJS", "MongoDB", "PL/SQL", "Matomo", "AWS"],
          features: [
            "PDF annotations and video embedding",
            "Real-time document heatmaps and analytics",
            "Interactive walkthroughs for documents",
          ],
          repo: null,
          demo: null,
          images: ["/assets/projects/enactify/1.svg"],
        },
        {
          id: "online-exam",
          title: "Online Exam Portable",
          summary:
            "End-to-end exam platform with real-time proctoring, auto-grading, and detailed analytics.",
          role: "Backend Developer",
          tech_stack: ["NestJS", "MongoDB", "MySQL"],
          features: [
            "Real-time proctoring",
            "Auto-grading & question bank",
            "Analytics dashboard",
          ],
          repo: null,
          demo: null,
          images: ["/assets/projects/online-exam/1.svg"],
        },
        {
          id: "esthers-influencer",
          title: "Esther’s Influencer Commerce Platform",
          summary:
            "Influencer marketing + e-commerce platform enabling creators to bind products with posts and earn commissions with real-time analytics.",
          role: "Backend Developer",
          tech_stack: ["NestJS", "MongoDB", "Microservices"],
          features: [
            "Post-product binding",
            "Commission tracking",
            "Real-time analytics",
          ],
          repo: null,
          demo: null,
          images: ["/assets/projects/esther/1.svg"],
        },
        {
          id: "quickride",
          title: "QuickRide — Ride Hailing",
          summary:
            "Real-time ride-hailing system with GPS tracking, fare estimation, and secure payments.",
          role: "Backend Developer",
          tech_stack: ["Node.js", "MongoDB"],
          features: [
            "Live GPS tracking",
            "Fare estimation",
            "Payment integrations",
          ],
          repo: null,
          demo: null,
          images: ["/assets/projects/quickride/1.svg"],
        },
        {
          id: "togoexpress",
          title: "TogoExpress — Food Delivery",
          summary:
            "Food delivery application with order tracking, restaurant search filters, offers, and delivery partner app.",
          role: "Backend Developer",
          tech_stack: ["Node.js", "MongoDB"],
          features: [
            "Real-time order tracking",
            "Restaurant filters",
            "Delivery partner app",
          ],
          repo: null,
          demo: null,
          images: ["/assets/projects/togoexpress/1.svg"],
        },
      ],
    },
    {
      route: "/resume",
      type: "resume",
      title: "Resume",
      file: "/assets/meet_aghera_resume_cv_v1.pdf",
      download_text: "Download PDF",
      sections: [
        {
          heading: "Work Experience",
          entries: [
            {
              company: "Brainvire Infotech Pvt. Ltd., Ahmedabad",
              title: "Senior Software Developer",
              period: "2021 - Present",
              bullet_points: [
                "Architected and developed RESTful and microservice APIs using NestJS and Node.js.",
                "Integrated third-party APIs for payments, messaging, and analytics.",
                "Automated CI/CD pipelines using Jenkins and CircleCI with Dockerized deployments.",
                "Optimized backend workflows using Redis queues for scalable, asynchronous task handling.",
                "Mentored junior developers and enforced code quality through reviews.",
              ],
            },
            {
              company: "XongoLab Technologies, Ahmedabad",
              title: "MEAN Stack Developer",
              period: "2019 - 2021",
              bullet_points: [
                "Developed and maintained scalable backend services using Node.js and Express.",
                "Designed optimized MongoDB schemas.",
                "Implemented JWT-based authentication and deployed on AWS and Heroku.",
              ],
            },
            {
              company: "SRKay Consulting Group, Surat",
              title: "Junior MEAN Stack Developer",
              period: "2018 - 2019",
              bullet_points: [
                "Developed RESTful services using Node.js and Express.",
                "Designed MongoDB schemas and performed unit testing.",
                "Implemented JWT authentication and authorization.",
              ],
            },
          ],
        },
        {
          heading: "Education",
          entries: [
            {
              institution:
                "Charotar University of Science and Technology (CHARUSAT) - Anand",
              degree: "B.Tech / Information Technology (IT)",
              cgpa: "7.8",
            },
          ],
        },
      ],
    },
    {
      route: "/chat",
      type: "chat",
      title: "Chat — Ask about my resume",
      widget_enabled: true,
      intro_text:
        "Ask me anything about my resume, projects or experience. Try: 'What projects show my AI experience?'",
      chatbot_id: "meet-resume-bot",
    },
    {
      route: "/contact",
      type: "contact",
      title: "Contact",
      content_markdown:
        "For queries, collaborations, or interviews, email: meet.aghera02@gmail.com or use the form below.",
      form_action: "/api/contact",
    },
  ],
  skills: {
    groups: [
      {
        name: "Languages & Runtimes",
        items: [{ name: "JavaScript/TypeScript", level: "Expert" }],
      },
      {
        name: "Frameworks & Libraries",
        items: [
          { name: "Node.js", level: "Expert" },
          { name: "NestJS", level: "Expert" },
          { name: "Express.js", level: "Advanced" },
          { name: "AngularJS", level: "Intermediate" },
        ],
      },
      {
        name: "Databases & Storage",
        items: [
          { name: "MongoDB", level: "Expert" },
          { name: "MySQL", level: "Advanced" },
          { name: "Redis", level: "Advanced" },
          { name: "ChromaDB/Vector DB", level: "Intermediate" },
        ],
      },
      {
        name: "DevOps & Cloud",
        items: [
          {
            name: "AWS (EC2, SES, ECR, Route53, CloudFront)",
            level: "Advanced",
          },
          { name: "Docker", level: "Advanced" },
          { name: "Jenkins", level: "Advanced" },
          { name: "CircleCI", level: "Advanced" },
        ],
      },
      {
        name: "Other Tools",
        items: [
          { name: "Git/GitLab/Bitbucket", level: "Advanced" },
          { name: "Twilio", level: "Intermediate" },
          { name: "Stripe/Dwolla", level: "Intermediate" },
          { name: "Matomo Analytics", level: "Intermediate" },
        ],
      },
      {
        name: "AI & LLM",
        items: [
          { name: "OpenAI (GPT-4)", level: "Intermediate" },
          { name: "LangChain", level: "Intermediate" },
          { name: "RAG / Vector Search", level: "Intermediate" },
        ],
      },
    ],
  },
  contact: {
    email: "meet.aghera02@gmail.com",
    phone: "+91-8128618862",
    location: "Ahmedabad, India",
    social: [
      {
        platform: "LinkedIn",
        url: "https://linkedin.com/in/meet-aghera",
        icon: "linkedin",
      },
      {
        platform: "GitHub",
        url: "https://github.com/meet-aghera",
        icon: "github",
      },
    ],
  },
  chatbot: {
    id: "meet-resume-bot",
    description:
      "Resume-focused multi-agent chatbot for Meet Aghera. Primary data sources: resume PDF, project pages, and project markdown files.",
    modes: ["hr", "cto", "developer"],
    default_mode: "hr",
    agents: [
      {
        id: "resume-agent",
        purpose:
          "Answer factual questions about the CV and work history using the resume PDF and structured resume data.",
        tools: ["pdf_loader", "vector_search"],
        example_prompts: [
          "What is Asker's total experience?",
          "List Meet's main responsibilities at Brainvire.",
          "Summarize the CV in 3 lines for HR.",
        ],
      },
      {
        id: "project-agent",
        purpose:
          "Provide project-level detail: architecture, tech stack, role, impact.",
        tools: ["page_retriever", "code_snippet_fetcher"],
        example_prompts: [
          "Explain the architecture of Stact AI.",
          "What problem did Enactify solve and how?",
        ],
      },
      {
        id: "system-design-agent",
        purpose:
          "Translate project descriptions into system-design explanations and interview-ready answers.",
        tools: ["diagram_generator", "prompt_formatter"],
        example_prompts: [
          "Design a scalable microservices architecture inspired by QuickRide.",
          "How would you scale the Online Exam platform for 100k concurrent users?",
        ],
      },
    ],
    api_contract: {
      chat_endpoint: "/api/chat",
      method: "POST",
      request_schema: {
        sessionId: "string",
        message: "string",
        mode: "string (optional: hr|cto|developer)",
      },
      response_schema: {
        reply: "string",
        sources: "[{type, id, text_snippet, url}]",
        agent: "string",
        confidence: "number",
      },
    },
    ui: {
      features: [
        "streaming_responses",
        "source_cards",
        "thumbs_feedback",
        "role_switcher",
        "download_transcript",
      ],
      quick_prompts: [
        "Summarize Meet's experience in 3 lines",
        "Which projects show AI experience?",
        "Show projects that used microservices",
      ],
    },
    ingestion: {
      documents: [
        { type: "resume_pdf", path: "/assets/meet_aghera_resume_cv_v1.pdf" },
        { type: "project_markdown", path: "/content/projects/stact-ai.md" },
        { type: "project_markdown", path: "/content/projects/enactify.md" },
      ],
      embedding_strategy: {
        chunk_size: 500,
        overlap: 50,
        model: "text-embedding-3-small",
      },
    },
  },
  developer_notes: {
    frontend_stack: "Next.js + Tailwind CSS + React (chat widget component)",
    backend_stack:
      "NestJS (REST) + PostgreSQL (metadata) + Redis (session/cache) + ChromaDB (vector store)",
    recommended_endpoints: [
      {
        path: "/api/chat",
        desc: "Chat endpoint implementing orchestrator + agents",
      },
      {
        path: "/api/ingest",
        desc: "Ingest docs into vector DB (POST files/URLs)",
      },
      {
        path: "/api/projects",
        desc: "Projects API for dynamic project pages",
      },
    ],
    ci_cd:
      "GitHub Actions or CircleCI; build/deploy to Vercel (frontend) and Docker/ECS or Render (backend).",
    security: [
      "Rate-limit chat endpoint to control token costs",
      "Sanitize uploaded files before ingestion",
      "Require auth for ingestion endpoints",
    ],
    notes: "Replace placeholder images and repo/demo URLs before deployment.",
  },
} as const;

export type Project = (typeof cursorPayload.pages)[2]["projects"][number];
export type SkillGroup = (typeof cursorPayload.skills.groups)[number];
