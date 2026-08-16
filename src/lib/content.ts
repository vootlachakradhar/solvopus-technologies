/**
 * Structured site content.
 *
 * This is the single source of truth for services, solutions, industries,
 * technology capabilities, the delivery model, demonstrations and insights.
 * It is also used to seed the database (see prisma/seed.ts).
 *
 * Nothing here fabricates clients, revenue, awards or certifications.
 * Demonstrations are clearly labelled as "Solvopus Demonstration".
 */

export type ServiceItem = {
  slug: string;
  name: string;
  description: string;
  capabilities: string[];
  icon: string; // icon key, see Icon component
};

export type ServiceCategory = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  services: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "software-engineering",
    name: "Software Engineering",
    tagline: "Design and build reliable software tailored to your business.",
    description:
      "Design and build reliable software tailored to your business processes, customers and growth objectives.",
    icon: "code",
    services: [
      {
        slug: "custom-software-development",
        name: "Custom Software Development",
        description:
          "Bespoke applications engineered around your exact business processes and goals.",
        capabilities: ["Requirements engineering", "Domain-driven design", "Full-stack development", "Quality engineering"],
        icon: "code",
      },
      {
        slug: "web-application-development",
        name: "Web Application Development",
        description: "Fast, secure and scalable web applications built with modern frameworks.",
        capabilities: ["React / Next.js", "TypeScript", "Server-side rendering", "Progressive web apps"],
        icon: "browser",
      },
      {
        slug: "mobile-application-development",
        name: "Mobile Application Development",
        description: "Native and cross-platform mobile apps for iOS and Android.",
        capabilities: ["iOS & Android", "Cross-platform", "Offline-first", "App store delivery"],
        icon: "mobile",
      },
      {
        slug: "enterprise-applications",
        name: "Enterprise Applications",
        description: "Robust systems that connect people, data and processes across your organisation.",
        capabilities: ["Multi-tenant architecture", "Role-based access", "Audit & compliance", "Integrations"],
        icon: "layers",
      },
      {
        slug: "api-development-integration",
        name: "API Development & Integration",
        description: "Reliable APIs and integrations that connect your systems and partners.",
        capabilities: ["REST & GraphQL", "Event-driven APIs", "Third-party integration", "API security"],
        icon: "plug",
      },
      {
        slug: "application-modernization",
        name: "Application Modernization",
        description: "Modernise legacy systems without disrupting the business.",
        capabilities: ["Legacy refactoring", "Strangler-fig migration", "Re-platforming", "Cloud readiness"],
        icon: "refresh",
      },
      {
        slug: "software-maintenance-support",
        name: "Software Maintenance & Support",
        description: "Ongoing support, monitoring and improvement for production systems.",
        capabilities: ["SLA-based support", "Monitoring & alerting", "Bug fixes & patches", "Performance tuning"],
        icon: "shield",
      },
    ],
  },
  {
    slug: "ai-intelligent-automation",
    name: "AI & Intelligent Automation",
    tagline: "Turn repetitive processes and data into intelligent workflows.",
    description:
      "Turn repetitive processes and business data into intelligent, automated workflows.",
    icon: "sparkles",
    services: [
      {
        slug: "generative-ai",
        name: "Generative AI",
        description: "Practical generative AI built into your products and operations.",
        capabilities: ["LLM integration", "Prompt engineering", "RAG pipelines", "Fine-tuning"],
        icon: "sparkles",
      },
      {
        slug: "ai-assistants",
        name: "AI Assistants",
        description: "Context-aware assistants that help customers and teams get work done.",
        capabilities: ["Conversational UX", "Knowledge grounding", "Tool use", "Guardrails"],
        icon: "chat",
      },
      {
        slug: "ai-agents",
        name: "AI Agents",
        description: "Autonomous agents that execute multi-step business tasks safely.",
        capabilities: ["Task planning", "Tool orchestration", "Human-in-the-loop", "Observability"],
        icon: "robot",
      },
      {
        slug: "intelligent-document-processing",
        name: "Intelligent Document Processing",
        description: "Extract structured data from invoices, contracts and forms at scale.",
        capabilities: ["OCR & extraction", "Classification", "Validation", "Human review"],
        icon: "document",
      },
      {
        slug: "workflow-automation",
        name: "Workflow Automation",
        description: "Replace manual, repetitive work with reliable automated workflows.",
        capabilities: ["Process design", "Integration orchestration", "Approvals", "Exception handling"],
        icon: "flow",
      },
      {
        slug: "machine-learning-solutions",
        name: "Machine Learning Solutions",
        description: "Predictive models that turn historical data into forward-looking decisions.",
        capabilities: ["Forecasting", "Classification", "Recommendation", "Anomaly detection"],
        icon: "chart",
      },
      {
        slug: "ai-integration",
        name: "AI Integration",
        description: "Embed AI into existing systems with security and observability.",
        capabilities: ["API gateways", "Caching & cost control", "Evals", "Monitoring"],
        icon: "plug",
      },
      {
        slug: "ai-powered-business-applications",
        name: "AI-powered Business Applications",
        description: "Full applications with AI woven into core workflows.",
        capabilities: ["Domain-specific copilots", "Semantic search", "Summarisation", "Decision support"],
        icon: "layers",
      },
    ],
  },
  {
    slug: "data-analytics",
    name: "Data & Analytics",
    tagline: "Build reliable data foundations for faster, better decisions.",
    description:
      "Build reliable data foundations that help teams make faster and better decisions.",
    icon: "database",
    services: [
      {
        slug: "data-engineering",
        name: "Data Engineering",
        description: "Scalable pipelines and storage that make data usable and trustworthy.",
        capabilities: ["ETL/ELT", "Data modelling", "Streaming", "Data quality"],
        icon: "database",
      },
      {
        slug: "data-pipelines",
        name: "Data Pipelines",
        description: "Automated movement and transformation of data across your stack.",
        capabilities: ["Batch & streaming", "Orchestration", "Schema management", "Idempotency"],
        icon: "flow",
      },
      {
        slug: "data-warehousing",
        name: "Data Warehousing",
        description: "Centralised, analytics-ready warehouses and lakehouses.",
        capabilities: ["Warehouse design", "Dimensional modelling", "Lakehouse", "Cost optimisation"],
        icon: "layers",
      },
      {
        slug: "business-intelligence",
        name: "Business Intelligence",
        description: "Self-service analytics that put answers in the hands of decision makers.",
        capabilities: ["Semantic layer", "Metrics", "Governance", "Adoption"],
        icon: "chart",
      },
      {
        slug: "dashboards",
        name: "Dashboards",
        description: "Clear, actionable dashboards for executives and operational teams.",
        capabilities: ["Executive dashboards", "Operational views", "Drill-downs", "Real-time"],
        icon: "dashboard",
      },
      {
        slug: "data-integration",
        name: "Data Integration",
        description: "Unify fragmented data sources into a single source of truth.",
        capabilities: ["Source connectors", "Master data", "Sync & CDC", "APIs"],
        icon: "plug",
      },
      {
        slug: "reporting-automation",
        name: "Reporting Automation",
        description: "Eliminate manual reporting with scheduled, accurate, automated reports.",
        capabilities: ["Scheduled reports", "Distribution", "Versioned metrics", "Exports"],
        icon: "document",
      },
      {
        slug: "data-quality-solutions",
        name: "Data Quality Solutions",
        description: "Keep data clean, consistent and reliable as it grows.",
        capabilities: ["Validation rules", "Deduplication", "Lineage", "Monitoring"],
        icon: "shield",
      },
    ],
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    tagline: "Build secure, scalable and cost-conscious cloud infrastructure.",
    description:
      "Build secure, scalable and cost-conscious cloud infrastructure.",
    icon: "cloud",
    services: [
      {
        slug: "cloud-architecture",
        name: "Cloud Architecture",
        description: "Well-architected foundations built for scale, security and cost.",
        capabilities: ["Reference architectures", "High availability", "Disaster recovery", "Cost modelling"],
        icon: "cloud",
      },
      {
        slug: "aws",
        name: "AWS",
        description: "Design, build and operate workloads on Amazon Web Services.",
        capabilities: ["Compute", "Containers", "Managed databases", "Serverless"],
        icon: "cloud",
      },
      {
        slug: "azure",
        name: "Azure",
        description: "Microsoft Azure solutions for enterprise and modern apps.",
        capabilities: ["App Services", "AKS", "Azure SQL", "Identity"],
        icon: "cloud",
      },
      {
        slug: "google-cloud",
        name: "Google Cloud",
        description: "Build on Google Cloud with data, AI and scalable compute.",
        capabilities: ["GKE", "BigQuery", "Cloud Run", "Vertex AI"],
        icon: "cloud",
      },
      {
        slug: "cloud-migration",
        name: "Cloud Migration",
        description: "Move workloads to the cloud with minimal risk and downtime.",
        capabilities: ["Assessment", "Rehost / refactor", "Cutover planning", "Validation"],
        icon: "refresh",
      },
      {
        slug: "devops",
        name: "DevOps",
        description: "Engineering practices and tooling that ship faster and safer.",
        capabilities: ["Trunk-based development", "IaC", "Observability", "SRE practices"],
        icon: "flow",
      },
      {
        slug: "ci-cd",
        name: "CI/CD",
        description: "Automated pipelines that build, test and deploy with confidence.",
        capabilities: ["Build & test automation", "Release management", "Canary deploys", "Rollbacks"],
        icon: "refresh",
      },
      {
        slug: "infrastructure-automation",
        name: "Infrastructure Automation",
        description: "Infrastructure as code for reproducible, auditable environments.",
        capabilities: ["Terraform", "Pulumi", "Policy as code", "Drift detection"],
        icon: "code",
      },
      {
        slug: "monitoring",
        name: "Monitoring",
        description: "Visibility into performance, reliability and cost across your stack.",
        capabilities: ["Metrics & logs", "Tracing", "Alerting", "SLOs"],
        icon: "dashboard",
      },
      {
        slug: "scalability-performance",
        name: "Scalability & Performance",
        description: "Make systems faster and able to grow with the business.",
        capabilities: ["Load testing", "Caching", "Autoscaling", "Optimisation"],
        icon: "chart",
      },
    ],
  },
  {
    slug: "digital-products-saas",
    name: "Digital Products & SaaS",
    tagline: "Turn ideas into scalable digital products from MVP to production.",
    description:
      "Turn ideas into scalable digital products from MVP to production.",
    icon: "rocket",
    services: [
      {
        slug: "saas-product-development",
        name: "SaaS Product Development",
        description: "Multi-tenant SaaS products engineered for growth.",
        capabilities: ["Multi-tenancy", "Billing", "Onboarding", "Analytics"],
        icon: "rocket",
      },
      {
        slug: "mvp-development",
        name: "MVP Development",
        description: "Validate ideas fast with focused, production-quality MVPs.",
        capabilities: ["Discovery & scoping", "Lean build", "User feedback loops", "Iteration"],
        icon: "rocket",
      },
      {
        slug: "product-engineering",
        name: "Product Engineering",
        description: "End-to-end engineering for products that scale with users.",
        capabilities: ["Architecture", "Performance", "Reliability", "Release cadence"],
        icon: "layers",
      },
      {
        slug: "platform-development",
        name: "Platform Development",
        description: "Platforms that host multiple products, integrations and users.",
        capabilities: ["Platform APIs", "Developer experience", "Marketplace", "Governance"],
        icon: "layers",
      },
      {
        slug: "multi-tenant-applications",
        name: "Multi-tenant Applications",
        description: "Secure, isolated multi-tenant architectures for B2B SaaS.",
        capabilities: ["Tenant isolation", "Customisation", "Usage metering", "Data partitioning"],
        icon: "layers",
      },
      {
        slug: "subscription-systems",
        name: "Subscription Systems",
        description: "Billing, plans, trials and renewals handled reliably.",
        capabilities: ["Plan management", "Invoicing", "Dunning", "Tax & compliance"],
        icon: "refresh",
      },
      {
        slug: "admin-portals",
        name: "Admin Portals",
        description: "Powerful internal tools to run your product and operations.",
        capabilities: ["Operations console", "Support tooling", "Audit logs", "Configurability"],
        icon: "dashboard",
      },
      {
        slug: "customer-portals",
        name: "Customer Portals",
        description: "Self-service portals that reduce support load and delight users.",
        capabilities: ["Account management", "Self-service", "Documentation", "Support"],
        icon: "browser",
      },
    ],
  },
  {
    slug: "digital-growth-marketing",
    name: "Digital Growth & Marketing",
    tagline: "Combine technology and marketing to create measurable growth.",
    description:
      "Combine technology and digital marketing to create measurable business growth.",
    icon: "growth",
    services: [
      {
        slug: "website-development",
        name: "Website Development",
        description: "Fast, SEO-ready websites that convert visitors into customers.",
        capabilities: ["Performance", "SEO foundations", "CMS", "Conversion design"],
        icon: "browser",
      },
      {
        slug: "seo",
        name: "SEO",
        description: "Technical and content SEO that grows organic visibility.",
        capabilities: ["Technical SEO", "Content strategy", "On-page", "Authority building"],
        icon: "search",
      },
      {
        slug: "search-marketing",
        name: "Search Marketing",
        description: "Search campaigns that reach buyers with intent.",
        capabilities: ["Google Ads", "Keyword strategy", "Landing pages", "Conversion tracking"],
        icon: "search",
      },
      {
        slug: "social-media-marketing",
        name: "Social Media Marketing",
        description: "Build presence and engagement where your audience spends time.",
        capabilities: ["Content calendars", "Community", "Paid social", "Analytics"],
        icon: "chat",
      },
      {
        slug: "content-strategy",
        name: "Content Strategy",
        description: "Content that educates buyers and supports every stage of the funnel.",
        capabilities: ["Editorial planning", "Thought leadership", "Repurposing", "Measurement"],
        icon: "document",
      },
      {
        slug: "digital-advertising",
        name: "Digital Advertising",
        description: "Performance advertising with clear measurement and ROI focus.",
        capabilities: ["Campaign management", "Audience targeting", "Creative testing", "Attribution"],
        icon: "growth",
      },
      {
        slug: "marketing-automation",
        name: "Marketing Automation",
        description: "Nurture leads and customers with automated, personalised journeys.",
        capabilities: ["Lifecycle journeys", "Lead scoring", "Email & CRM", "Segmentation"],
        icon: "flow",
      },
      {
        slug: "analytics-conversion-optimization",
        name: "Analytics & Conversion Optimization",
        description: "Turn traffic into revenue with measurement and experimentation.",
        capabilities: ["Funnel analytics", "A/B testing", "Heatmaps", "CRO roadmaps"],
        icon: "chart",
      },
    ],
  },
];

export type Solution = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  approach: string;
  technology: string[];
  outcome: string;
  icon: string;
};

export const solutions: Solution[] = [
  {
    slug: "business-automation",
    name: "Business Automation",
    summary: "Replace repetitive manual processes with intelligent workflows.",
    problem:
      "Teams spend significant time on repetitive, manual tasks — data entry, approvals, document handling, status updates — that are slow, error-prone and expensive to scale.",
    approach:
      "We map your processes end-to-end, identify automation opportunities, and build reliable workflows with integrations, rules and AI where it adds value.",
    technology: ["Workflow engines", "API integrations", "AI / IDP", "RPA where appropriate"],
    outcome:
      "Lower operational cost, faster cycle times, fewer errors and people freed to focus on higher-value work.",
    icon: "flow",
  },
  {
    slug: "digital-customer-experience",
    name: "Digital Customer Experience",
    summary: "Create faster, simpler and more engaging customer journeys.",
    problem:
      "Customers expect fast, frictionless digital experiences. Clunky journeys, slow pages and disconnected channels drive churn and lost revenue.",
    approach:
      "We design and build customer-facing applications and portals that are fast, accessible and consistent across channels, grounded in real user behaviour.",
    technology: ["Web & mobile", "Design systems", "Personalisation", "Analytics"],
    outcome:
      "Higher conversion, better retention and a customer experience that reflects the quality of your brand.",
    icon: "browser",
  },
  {
    slug: "ai-for-business",
    name: "AI for Business",
    summary: "Move from AI experimentation to practical business outcomes.",
    problem:
      "Most organisations have tried AI in pockets but struggle to turn experiments into reliable, valuable production capabilities.",
    approach:
      "We help you identify high-value AI use cases, build grounded and observable AI features, and integrate them securely into your products and operations.",
    technology: ["LLMs", "RAG", "AI agents", "Evals & guardrails"],
    outcome:
      "Faster decisions, automated work, better customer support and new product capabilities — adopted responsibly.",
    icon: "sparkles",
  },
  {
    slug: "data-decision-intelligence",
    name: "Data & Decision Intelligence",
    summary: "Transform fragmented data into actionable intelligence.",
    problem:
      "Data is scattered across systems, inconsistent and hard to trust, so decisions are made on intuition rather than evidence.",
    approach:
      "We build reliable data foundations — pipelines, warehousing, quality and governance — and surface insights through dashboards and decision-ready metrics.",
    technology: ["Data pipelines", "Warehousing", "BI", "Data quality"],
    outcome:
      "A single source of truth, faster reporting and decisions grounded in trustworthy data.",
    icon: "chart",
  },
  {
    slug: "digital-commerce",
    name: "Digital Commerce",
    summary: "Build modern digital commerce experiences.",
    problem:
      "Legacy commerce platforms are rigid, slow and expensive to extend, limiting growth and customer experience.",
    approach:
      "We build modern, composable commerce experiences — storefronts, checkout, payments, inventory and admin — that scale with your business.",
    technology: ["Headless commerce", "Payments", "Search", "CMS"],
    outcome:
      "Faster storefronts, higher conversion and a commerce platform that grows with your catalogue and channels.",
    icon: "cart",
  },
  {
    slug: "enterprise-applications",
    name: "Enterprise Applications",
    summary: "Modernize the systems that power your business.",
    problem:
      "Core enterprise systems become slow, expensive and risky to change, holding the business back from new initiatives.",
    approach:
      "We modernise legacy applications incrementally — refactoring, re-platforming and integrating — without disrupting ongoing operations.",
    technology: ["Modern frameworks", "APIs", "Cloud", "Microservices"],
    outcome:
      "Systems that are faster to change, cheaper to run and ready to support new business opportunities.",
    icon: "layers",
  },
  {
    slug: "cloud-transformation",
    name: "Cloud Transformation",
    summary: "Build secure and scalable cloud foundations.",
    problem:
      "On-premise and ad-hoc cloud setups limit scalability, reliability and speed of delivery while increasing cost and risk.",
    approach:
      "We design well-architected cloud foundations, migrate workloads safely, and establish DevOps practices for continuous, reliable delivery.",
    technology: ["AWS / Azure / GCP", "IaC", "CI/CD", "Observability"],
    outcome:
      "Scalable, secure and cost-efficient infrastructure with faster, safer releases.",
    icon: "cloud",
  },
  {
    slug: "marketing-technology",
    name: "Marketing Technology",
    summary: "Connect technology, data and marketing to grow acquisition and retention.",
    problem:
      "Marketing and technology are disconnected, making it hard to measure what works and to act on customer signals in real time.",
    approach:
      "We connect your website, CRM, analytics and advertising into a measurable growth engine with automation and clear attribution.",
    technology: ["Web & CMS", "CRM", "Analytics", "Marketing automation"],
    outcome:
      "Better-qualified leads, lower acquisition cost and a marketing function that can prove its impact.",
    icon: "growth",
  },
];

export type Industry = {
  slug: string;
  name: string;
  tagline: string;
  challenges: string[];
  opportunities: string[];
  capabilities: string[];
  exampleSolutions: string[];
  icon: string;
};

export const industries: Industry[] = [
  {
    slug: "healthcare-life-sciences",
    name: "Healthcare & Life Sciences",
    tagline: "Technology solutions for healthcare and life sciences organizations.",
    challenges: ["Data privacy and compliance", "Disconnected clinical and operational systems", "Manual administrative workflows", "Patient engagement gaps"],
    opportunities: ["Patient portals & telehealth", "Clinical data integration", "AI-assisted documentation", "Operational automation"],
    capabilities: ["Software Engineering", "AI & Automation", "Data & Analytics", "Security-conscious engineering"],
    exampleSolutions: ["Patient engagement platform", "Clinical document processing", "Operational analytics dashboard"],
    icon: "shield",
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    tagline: "Technology solutions for financial services organizations.",
    challenges: ["Regulatory compliance", "Legacy core systems", "Fraud and security", "Customer experience expectations"],
    opportunities: ["Digital onboarding", "Decision intelligence", "Automation of back-office", "Secure APIs"],
    capabilities: ["Software Engineering", "Data & Analytics", "Cloud & DevOps", "Security-conscious engineering"],
    exampleSolutions: ["Digital onboarding journey", "Risk analytics dashboard", "Loan automation workflow"],
    icon: "chart",
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    tagline: "Technology solutions for retail and e-commerce businesses.",
    challenges: ["Omnichannel consistency", "Inventory and pricing complexity", "Cart abandonment", "Scaling during peaks"],
    opportunities: ["Modern commerce platforms", "Personalisation", "Marketing technology", "Operations automation"],
    capabilities: ["Digital Products & SaaS", "Digital Growth & Marketing", "Data & Analytics", "Cloud & DevOps"],
    exampleSolutions: ["Headless commerce storefront", "Personalised recommendations", "Inventory analytics"],
    icon: "cart",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    tagline: "Technology solutions for manufacturing organizations.",
    challenges: ["Disconnected shop-floor and business systems", "Manual reporting", "Supply-chain visibility", "Asset downtime"],
    opportunities: ["IoT & telemetry", "Predictive maintenance", "Operations dashboards", "Workflow automation"],
    capabilities: ["Software Engineering", "Data & Analytics", "Cloud & DevOps", "AI & Automation"],
    exampleSolutions: ["Production monitoring dashboard", "Predictive maintenance model", "Supplier integration platform"],
    icon: "layers",
  },
  {
    slug: "education",
    name: "Education",
    tagline: "Technology solutions for education organizations.",
    challenges: ["Student engagement", "Administrative burden", "Fragmented learning systems", "Scalability of digital delivery"],
    opportunities: ["Learning platforms", "Student portals", "Analytics for outcomes", "Automation of admissions"],
    capabilities: ["Software Engineering", "Digital Products & SaaS", "AI & Automation", "Data & Analytics"],
    exampleSolutions: ["Learning management platform", "Admissions automation", "Student success analytics"],
    icon: "document",
  },
  {
    slug: "logistics-transportation",
    name: "Logistics & Transportation",
    tagline: "Technology solutions for logistics and transportation organizations.",
    challenges: ["Real-time visibility", "Route and capacity optimisation", "Manual coordination", "Integration with partners"],
    opportunities: ["Tracking platforms", "Operations dashboards", "AI route optimisation", "Automation of dispatch"],
    capabilities: ["Software Engineering", "Data & Analytics", "Cloud & DevOps", "AI & Automation"],
    exampleSolutions: ["Shipment tracking platform", "Route optimisation engine", "Dispatch automation"],
    icon: "flow",
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    tagline: "Technology solutions for professional services firms.",
    challenges: ["Manual engagement delivery", "Time and billing inefficiency", "Knowledge management", "Client reporting"],
    opportunities: ["Client portals", "Engagement management", "Document automation", "Practice analytics"],
    capabilities: ["Software Engineering", "Digital Products & SaaS", "AI & Automation", "Data & Analytics"],
    exampleSolutions: ["Client collaboration portal", "Engagement management tool", "Knowledge assistant"],
    icon: "document",
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "Technology solutions for real estate businesses.",
    challenges: ["Lead management", "Listing operations", "Manual documentation", "Customer experience"],
    opportunities: ["Listing platforms", "CRM & automation", "Analytics", "Customer portals"],
    capabilities: ["Software Engineering", "Digital Growth & Marketing", "Data & Analytics", "Digital Products & SaaS"],
    exampleSolutions: ["Property listing platform", "Lead automation workflow", "Portfolio analytics dashboard"],
    icon: "layers",
  },
  {
    slug: "technology-saas",
    name: "Technology & SaaS",
    tagline: "Technology solutions for technology and SaaS companies.",
    challenges: ["Scaling the platform", "Reliability and release velocity", "Multi-tenant complexity", "Data and AI integration"],
    opportunities: ["Product engineering", "Platform scalability", "AI features", "DevOps maturity"],
    capabilities: ["Software Engineering", "Digital Products & SaaS", "Cloud & DevOps", "AI & Automation"],
    exampleSolutions: ["Multi-tenant SaaS platform", "AI feature integration", "Reliability & observability uplift"],
    icon: "rocket",
  },
  {
    slug: "startups-emerging-businesses",
    name: "Startups & Emerging Businesses",
    tagline: "Technology solutions for startups and emerging businesses.",
    challenges: ["Limited engineering bandwidth", "Speed to market", "Budget constraints", "Building the right MVP"],
    opportunities: ["MVP development", "Product engineering", "Growth marketing", "Scalable foundations"],
    capabilities: ["Software Engineering", "Digital Products & SaaS", "Digital Growth & Marketing", "Cloud & DevOps"],
    exampleSolutions: ["MVP build & launch", "Growth-ready website", "Analytics foundation"],
    icon: "rocket",
  },
];

export type TechItem = { name: string; description?: string };
export type TechCategory = { category: string; items: TechItem[] };

export const technologyCapabilities: TechCategory[] = [
  {
    category: "Frontend",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js" },
      { name: "Python" },
      { name: "Java" },
      { name: ".NET" },
    ],
  },
  {
    category: "Data",
    items: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "Data Warehouses" },
    ],
  },
  {
    category: "AI",
    items: [
      { name: "OpenAI" },
      { name: "Anthropic" },
      { name: "Google AI" },
      { name: "Machine Learning" },
      { name: "RAG" },
      { name: "AI Agents" },
    ],
  },
  {
    category: "Cloud",
    items: [
      { name: "AWS" },
      { name: "Azure" },
      { name: "Google Cloud" },
    ],
  },
  {
    category: "DevOps",
    items: [
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "CI/CD" },
      { name: "Terraform" },
    ],
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const deliverySteps: ProcessStep[] = [
  { step: "01", title: "Discover", description: "Understand the business problem, goals and constraints." },
  { step: "02", title: "Define", description: "Translate requirements into a clear solution architecture and roadmap." },
  { step: "03", title: "Design", description: "Create user experiences, workflows and technical designs." },
  { step: "04", title: "Build", description: "Develop the solution using modern engineering practices." },
  { step: "05", title: "Validate", description: "Test functionality, performance, security and usability." },
  { step: "06", title: "Deploy", description: "Deploy to production with monitoring and operational readiness." },
  { step: "07", title: "Evolve", description: "Provide support, optimization and continuous improvement." },
];

export type Demonstration = {
  slug: string;
  title: string;
  industry: string;
  challenge: string;
  approach: string;
  solution: string;
  technology: string[];
  outcome: string;
  icon: string;
};

export const demonstrations: Demonstration[] = [
  {
    slug: "ai-customer-support-assistant",
    title: "AI Customer Support Assistant",
    industry: "Technology & SaaS",
    challenge: "Support teams spend hours answering repetitive questions, slowing response times for complex issues.",
    approach: "We designed a grounded AI assistant that retrieves from documentation and hands off to humans with full context.",
    solution: "A conversational assistant with RAG over knowledge base, tool use for account actions, and a human-in-the-loop review queue.",
    technology: ["Next.js", "Node.js", "PostgreSQL", "LLM", "RAG"],
    outcome: "Faster first responses, lower support load and a reviewable, safe AI experience.",
    icon: "chat",
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    industry: "Professional Services",
    challenge: "A multi-step approval and document-handling process was manual, slow and error-prone.",
    approach: "We mapped the process, identified automation points, and built an orchestration layer with human approvals.",
    solution: "A workflow engine with integrations, document processing, conditional routing and an admin console.",
    technology: ["Node.js", "Workflow engine", "IDP", "PostgreSQL"],
    outcome: "Cycle time reduced and exceptions handled consistently with full audit trail.",
    icon: "flow",
  },
  {
    slug: "saas-administration-platform",
    title: "SaaS Administration Platform",
    industry: "Technology & SaaS",
    challenge: "Operating a multi-tenant SaaS required manual tenant configuration and limited visibility.",
    approach: "We built an admin platform for tenant management, billing, support and operational analytics.",
    solution: "A multi-tenant admin console with role-based access, audit logs and usage metering.",
    technology: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
    outcome: "Faster tenant onboarding, safer operations and clear usage insight.",
    icon: "dashboard",
  },
  {
    slug: "data-analytics-dashboard",
    title: "Data Analytics Dashboard",
    industry: "Retail & E-commerce",
    challenge: "Decisions were made on fragmented spreadsheets with inconsistent definitions.",
    approach: "We built a central data model and an executive dashboard grounded in a single source of truth.",
    solution: "A data pipeline, warehouse layer and interactive dashboard with drill-downs and scheduled reports.",
    technology: ["Python", "PostgreSQL", "Data warehouse", "BI"],
    outcome: "Faster reporting and decisions grounded in trustworthy, consistent metrics.",
    icon: "chart",
  },
  {
    slug: "ecommerce-platform",
    title: "E-commerce Platform",
    industry: "Retail & E-commerce",
    challenge: "A legacy storefront was slow and hard to extend, limiting growth.",
    approach: "We rebuilt the storefront headless with a modern checkout and admin.",
    solution: "A headless commerce platform with search, payments, inventory and an admin console.",
    technology: ["Next.js", "Node.js", "PostgreSQL", "Payments"],
    outcome: "Faster storefront, higher conversion and a platform that scales with the catalogue.",
    icon: "cart",
  },
  {
    slug: "employee-management-system",
    title: "Employee Management System",
    industry: "Professional Services",
    challenge: "HR processes were spread across documents and email, with no single view.",
    approach: "We built a unified employee management system covering records, leave and reporting.",
    solution: "A web application with role-based access, workflows and analytics for HR teams.",
    technology: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
    outcome: "A single source of truth for employee data and automated HR workflows.",
    icon: "layers",
  },
];

export type InsightPost = {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readingMinutes: number;
  excerpt: string;
  content: string;
  tags: string[];
};

export const insightCategories = [
  "AI",
  "Software Engineering",
  "Cloud",
  "Data",
  "Automation",
  "Digital Transformation",
  "Digital Marketing",
  "Business Technology",
];

export const insightPosts: InsightPost[] = [
  {
    slug: "moving-from-ai-experiments-to-production",
    title: "Moving from AI Experiments to Production",
    category: "AI",
    author: "Solvopus Team",
    date: "2026-07-21",
    readingMinutes: 6,
    excerpt:
      "Most organisations have tried AI in pockets. Turning those experiments into reliable, valuable production capabilities takes more than a prompt.",
    tags: ["AI", "Generative AI", "RAG"],
    content:
      "## Why most AI experiments stall\n\nPilots demonstrate what is possible, but production demands reliability, cost control, safety and observability. An assistant that works on a demo dataset can fail silently on real data.\n\n## What production-grade AI requires\n\n- **Grounding**: retrieve from your own knowledge so answers are accurate and citable.\n- **Guardrails**: validate inputs and outputs, and keep humans in the loop for high-stakes actions.\n- **Evals**: measure quality continuously, not just at launch.\n- **Observability**: trace every request, token and tool call.\n- **Cost control**: cache, route and budget so AI scales economically.\n\n## A practical path forward\n\nStart with one well-scoped workflow, instrument it heavily, and expand once it is reliable. AI that is small, grounded and observable creates far more value than a broad but brittle rollout.",
  },
  {
    slug: "building-reliable-data-foundations",
    title: "Building Reliable Data Foundations",
    category: "Data",
    author: "Solvopus Team",
    date: "2026-07-08",
    readingMinutes: 5,
    excerpt:
      "Dashboards are only as trustworthy as the data behind them. Here is how we think about building foundations that last.",
    tags: ["Data", "Analytics", "Data Quality"],
    content:
      "## Trust before insight\n\nTeams lose faith in dashboards the moment numbers disagree. A reliable data foundation is the prerequisite for any analytics or AI initiative.\n\n## The foundations that matter\n\n- **A single source of truth** with clear ownership.\n- **Documented metrics** so everyone uses the same definitions.\n- **Quality checks** that fail loudly instead of silently.\n- **Lineage** so you can trace any number back to its source.\n\n## Start small, stay honest\n\nYou do not need a perfect warehouse on day one. You need trustworthy metrics for the decisions you are making today, with a foundation that can grow.",
  },
  {
    slug: "automation-that-actually-saves-time",
    title: "Automation That Actually Saves Time",
    category: "Automation",
    author: "Solvopus Team",
    date: "2026-06-24",
    readingMinutes: 4,
    excerpt:
      "Automation projects fail when they start with the tool instead of the process. Here is a better sequence.",
    tags: ["Automation", "Workflow", "Operations"],
    content:
      "## Start with the process, not the tool\n\nThe biggest waste in automation is automating a process that should not exist. Before building, map the process end-to-end and remove unnecessary steps.\n\n## Where automation pays off\n\n- Repetitive, rule-based work with clear inputs and outputs.\n- Hand-offs between systems that today require manual copy-paste.\n- Approvals and notifications that follow predictable rules.\n\n## Keep humans in the loop\n\nThe best automation handles the routine and escalates the exceptional, with full context, to a person. That combination of speed and judgement is where the real value lives.",
  },
  {
    slug: "modernizing-legacy-applications-safely",
    title: "Modernizing Legacy Applications Safely",
    category: "Software Engineering",
    author: "Solvopus Team",
    date: "2026-06-10",
    readingMinutes: 6,
    excerpt:
      "Legacy systems hold the business back, but big-bang rewrites are risky. An incremental approach delivers value continuously.",
    tags: ["Modernization", "Architecture", "Cloud"],
    content:
      "## The risk of the big rewrite\n\nRewriting a core system from scratch rarely goes to plan. The business keeps changing while the new system is built, and the two drift apart.\n\n## The strangler-fig approach\n\nInstead, replace the legacy system piece by piece. Route new functionality to modern services, and let the old system shrink until it can be retired safely.\n\n## Principles that keep it safe\n\n- **Keep behaviour**: capture current behaviour with tests before changing it.\n- **Introduce seams**: add APIs in front of legacy so you can swap implementations later.\n- **Ship incrementally**: deliver value at every step, not only at the end.\n\nModernisation is not a project — it is a way of evolving the system continuously.",
  },
];

export const securityTopics = [
  { title: "Secure Development", description: "Security considered throughout the development lifecycle, not bolted on at the end." },
  { title: "Data Protection", description: "Sensitive data handled with care — minimised, protected and accessed on a need-to-know basis." },
  { title: "Access Control", description: "Role-based access and least-privilege principles across applications and infrastructure." },
  { title: "Encryption", description: "Encryption in transit and at rest for data that matters." },
  { title: "Secure APIs", description: "APIs designed with authentication, authorisation and input validation by default." },
  { title: "Backup & Recovery", description: "Tested backups and recovery procedures so the business keeps running." },
  { title: "Monitoring", description: "Continuous monitoring and alerting across applications and infrastructure." },
  { title: "Quality Assurance", description: "Testing and review practices that catch issues before they reach production." },
];

export const values = [
  { title: "Customer First", description: "We start with the business problem, not the technology." },
  { title: "Engineering Excellence", description: "We build with care, rigour and a long-term mindset." },
  { title: "Transparency", description: "We communicate clearly, including when something is hard." },
  { title: "Continuous Learning", description: "We stay current and improve continuously." },
  { title: "Security & Responsibility", description: "We handle data and systems with the care they deserve." },
  { title: "Long-Term Partnership", description: "We aim to be a partner, not a one-off vendor." },
];

// Budget ranges and their estimated pipeline value (midpoint, INR)
export const budgetRanges = [
  "Under ₹50,000",
  "₹50,000 – ₹2 Lakhs",
  "₹2 Lakhs – ₹5 Lakhs",
  "₹5 Lakhs – ₹10 Lakhs",
  "₹10 Lakhs – ₹25 Lakhs",
  "₹25 Lakhs+",
  "Not Sure",
];

export const timelines = [
  "Immediately",
  "Within 1 Month",
  "1–3 Months",
  "3–6 Months",
  "6+ Months",
  "Not Sure",
];

export const engagementTypes = [
  "Fixed Project",
  "Dedicated Team",
  "Monthly Retainer",
  "Consulting",
  "Long-term Partnership",
  "Not Sure",
];

export const serviceOptions = [
  "Custom Software",
  "Web Application",
  "Mobile Application",
  "AI / Generative AI",
  "AI Agent / Automation",
  "Data & Analytics",
  "Cloud / DevOps",
  "SaaS Product",
  "Digital Transformation",
  "Digital Marketing",
  "Website / E-commerce",
  "Application Modernization",
  "IT Consulting",
  "Maintenance / Support",
  "Other",
];

export const integrationOptions = [
  "API",
  "ERP",
  "CRM",
  "Payment Gateway",
  "Third-party Applications",
  "Other",
];

export const cloudPlatforms = ["AWS", "Azure", "Google Cloud", "No Preference", "Not Sure"];
