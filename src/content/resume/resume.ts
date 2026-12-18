import type { ResumeContent } from "@/types/resume";

// Facts below are transcribed from Rajat Debnath's LinkedIn-generated resume,
// supplied on 2026-09-17. Keep claims aligned with that source.
export const resumeContent: ResumeContent = {
  about: [
    "Most businesses don't need more technology. They need better ways to get work done. I am Rajat Debnath, an AI Engineer based in Agartala, Tripura, India, focused on exploring how AI solves real operational problems — from building practical AI systems and automating disconnected workflows to turning operational data into useful insights for better decisions.",
    "My approach starts with understanding the business problem first, identifying where technology actually creates value, and building dependable systems that work reliably in practice rather than stopping at a prototype or notebook.",
    "My engineering path began in software development during a remote internship with Yupcha, where I designed and built a reusable component library published as an npm package. I later joined Techno Electric & Engineering Co. Ltd. as a Graduate Engineer Trainee working on industrial smart-meter data processing, analysis, and operational reporting.",
    "I now work as an AI Engineer with Kyma AI Innovations, building production AI products, RAG pipelines, SaaS workflows, and the infrastructure connecting models to real users. Alongside engineering roles, I work on building technology-driven businesses and exploring opportunities where AI can create commercial value.",
    "I am completing a Bachelor of Technology in Electrical Engineering at the National Institute of Technology Agartala (2022–2026) and previously ran daily career opportunity updates for 3,500+ students and alumni through the NSP community. I document what I build, share business and AI insights, and occasionally experiment with emerging technologies like agents, computer vision, and edge AI.",
  ],
  summary: "AI Engineer focused on building practical AI systems, workflow automation, and business intelligence from real operational problems.",
  positioning: "Building AI Systems | Business Growth & Operations | AI Implementation | Workflow Automation | Business Intelligence.",
  capabilityFocus: [
    { area: "AI Systems & Implementation", description: "Building practical RAG pipelines, intelligent assistants, and production AI systems anchored to real business requirements." },
    { area: "Workflow Automation", description: "Reducing repetitive manual work and connecting disconnected processes across software and operations." },
    { area: "Business Intelligence & Data", description: "Turning raw operational and industrial data into reliable reporting and decision-ready insights." },
    { area: "Production Software Engineering", description: "Python, TypeScript, reusable architectures, testing, deployment, and maintainable system boundaries." },
    { area: "Technology Exploration", description: "Researching business bottlenecks, AI product experiments, and emerging areas including agents, computer vision, and edge AI." },
  ],
  experience: [
    {
      role: "AI Engineer",
      organization: "Kyma AI Innovations",
      location: "Agartala",
      startDate: "May 2026",
      endDate: "Present",
      summary: "Part of the team building production-grade AI products and product infrastructure.",
      highlights: [
        "Work on RAG pipelines and AI systems, including EduRAG, an AI-powered academic knowledge engine.",
        "Contribute to SaaS product development from prototype to launch.",
        "Focus on pipelines, integration, deployment, and AI systems infrastructure.",
      ],
    },
    {
      role: "Graduate Engineer Trainee",
      organization: "Techno Electric & Engineering Co. Ltd.",
      location: "Agartala",
      startDate: "January 2026",
      endDate: "June 2026",
      summary: "Worked on a smart meter project with a focus on data handling, analysis, processing, and operational reporting.",
      highlights: [
        "Supported data processing for operational reporting.",
        "Gained exposure to industrial data quality, reporting reliability, and analysis at scale.",
      ],
    },
    {
      role: "Software Developer Intern",
      organization: "Yupcha",
      location: "Agartala, India — Remote",
      startDate: "January 2025",
      endDate: "April 2025",
      summary: "Designed and built a reusable component library that was published as an npm package.",
      highlights: [
        "Worked across design, testing, versioning, and deployment.",
        "Collaborated on integration patterns and reusable software infrastructure.",
      ],
    },
    {
      role: "Community Distribution",
      organization: "NSP",
      location: "Tripura, India",
      startDate: "November 2022",
      endDate: "January 2025",
      summary: "Managed and published daily job updates across LinkedIn and WhatsApp for an active network of more than 3,500 students and alumni.",
    },
  ],
  education: [
    {
      institution: "National Institute of Technology Agartala",
      credential: "Bachelor of Technology",
      field: "Electrical Engineering",
      startDate: "August 2022",
      endDate: "June 2026",
    },
    {
      institution: "Belonia Vidyapith HS School",
      credential: "Science",
      startDate: "January 2014",
      endDate: "July 2021",
    },
  ],
};
