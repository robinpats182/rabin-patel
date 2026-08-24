export interface Experience { company: string; role: string; location: string; dates: string; summary: string; bullets: string[]; tools: string[] }
export interface Project { title: string; eyebrow: string; problem: string; description: string; result: string; tech: string[]; href?: string; repo?: string }
export interface SkillGroup { label: string; items: string[] }
export interface Education { degree: string; institution: string; dates: string; detail: string }
export interface Certification { name: string; issuer: string; year: string }
export interface Profile { name: string; role: string; value: string; location: string; availability: string; email: string; phone: string; linkedin: string; linkedinLabel: string; github: string; portfolio: string; cv: string; years: string; stack: string; languages: string; authorization: string; bio: string; experience: Experience[]; skills: SkillGroup[]; projects: Project[]; education: Education[]; certifications: Certification[]; thesis: string; openSource: string; interests: string[]; toolkit: { label: string; blurb: string }[] }

export const profile: Profile = {
  name: 'Rabin Patel', role: 'Fullstack Developer · AI & Automation',
  value: 'I write down problems before codes and occasionally have a good one.',
  location: 'Berlin, Germany', availability: 'Open to remote, hybrid, and relocation opportunities',
  email: 'rabinpatel150@gmail.com', phone: '+49 176 880 8339',
  linkedin: 'https://www.linkedin.com/in/rabin-patel-709814239/', linkedinLabel: 'linkedin.com/in/rabinpatel182',
  github: 'https://github.com/robinpats182', portfolio: 'https://rabin-patel.vercel.app', cv: '/Rabin_Patel.pdf',
  years: '3+ years', stack: 'Python · React · FastAPI', languages: 'English C1  ·  German A2', authorization: 'EU / German work authorization',
  bio: 'Software engineer with experience across frontend development, Python automation, applied machine learning, and data-informed operations. Currently completing an M.Sc. in Information Technology with a focus on AI & Data Analytics.',
  interests: [
    "Open source",
    "Mechanical keyboards",
    "Hiking",
    "Generative art",
    "Chess",
    "Home automation",
    "Photography",
    "Language learning",
  ],
  toolkit: [
    { label: "Python", blurb: "Built the OCR invoice-matching pipeline at Hyo Seong Europe." },
    { label: "React", blurb: "Frontend for the phishing-detection dashboard and this site." },
    { label: "PostgreSQL", blurb: "Stored and queried reconciliation records for monthly audits." },
    { label: "Docker", blurb: "Containerized the phishing classifier's CI/CD pipeline." },
    { label: "FastAPI", blurb: "Served the phishing-detection model behind a typed API." },
    { label: "Next.js", blurb: "Shipped this portfolio, server-rendered end to end." },
    { label: "TypeScript", blurb: "Typed the frontend and Pydantic-adjacent API contracts." },
    { label: "RAG / AI", blurb: "Currently building a document-intelligence agent with it." },
  ],
  experience: [
    { company: 'Hyo Seong Europe GmbH', role: 'Working Student · Operations Support', location: 'Berlin, Germany', dates: '03/2026 — Present', summary: 'Digitizing material flow and audit workflows across operations.', bullets: ['Cut manual invoice cross-checking across 50–200+ monthly invoices with a Python OCR and Excel reconciliation tool.', 'Improved material-flow accuracy with an in-house app spanning imports, production, storage, FIFO quality, and exports alongside SAP.', 'Presented Power BI audit findings and digitalization initiatives to align workflows with the Plant Director.'], tools: ['Python', 'OCR', 'Excel', 'Power BI', 'SAP'] },
    { company: 'Web Experts Nepal', role: 'Frontend Developer', location: 'Kathmandu, Nepal', dates: '10/2022 — 05/2024', summary: 'Built modern web applications and automation workflows for enterprise clients.', bullets: ['Delivered interactive React and JavaScript interfaces for enterprise projects including Lakeview Precision and Modern Design Wardrobes.', 'Established a foundation for backend development through Python automation scripts for API testing and deployment workflows.'], tools: ['React', 'JavaScript', 'Python', 'REST APIs', 'Git'] }
  ],
  skills: [
    { label: 'Languages', items: ['Python', 'JavaScript', 'SQL'] },
    { label: 'Frameworks & AI', items: ['FastAPI', 'Next.js', 'React', 'TensorFlow', 'HuggingFace', 'RAG'] },
    { label: 'Data & Operations', items: ['OCR', 'Excel automation', 'Power BI', 'Pydantic', 'Big Data'] },
    { label: 'Cloud & Tools', items: ['Git', 'Docker', 'GitHub Actions', 'CI/CD', 'SAP'] }
  ],
  projects: [
    { title: 'Bill reconciliation tool', eyebrow: 'Operations automation · Hyo Seong Europe', problem: 'Monthly invoice audits were slowed by repetitive manual matching.', description: 'A Python + OCR workflow that matches scanned invoices against Excel statements and flags missing entries, mismatches, and discrepancies.', result: 'Built for 50–200+ invoices per monthly audit.', tech: ['Python', 'OCR', 'Excel'], repo: 'https://github.com/robinpats182' },
    { title: 'Phishing email detection system', eyebrow: 'Senior IT Project', problem: 'Teams need a fast, explainable first pass on suspicious messages.', description: 'An ML classifier using TF-IDF and Logistic Regression, paired with a Next.js frontend and FastAPI backend with Pydantic schemas.', result: 'Containerized CI/CD workflow with GitHub Actions and Docker.', tech: ['Next.js', 'FastAPI', 'ML', 'Docker'], repo: 'https://github.com/robinpats182' },
    { title: 'Document intelligence agent', eyebrow: 'Demo project', problem: 'Large PDF collections are difficult to query with confidence.', description: 'A production-ready RAG system for natural-language questions over PDFs, with automated ingestion, persistent storage, and containerized deployment.', result: 'HuggingFace embeddings + Llama 3 retrieval pipeline.', tech: ['RAG', 'Llama 3', 'HuggingFace'], href: 'https://rabin-patel.vercel.app' }
  ],
  education: [
    { degree: 'M.Sc. Information Technology · AI & Data Analytics', institution: 'Mediadesign Hochschule, Berlin', dates: '04/2025 — Present · Expected 08/2026', detail: 'Machine Learning and Intelligent Systems (1.0) · Senior IT Project (1.3) · Data Engineering and Big Data Systems (1.3)' },
    { degree: 'B.Sc. Computer Science', institution: 'Herald College Kathmandu', dates: '02/2019 — 03/2022', detail: 'Computer science foundation across software development and systems.' }
  ],
  certifications: [{ name: 'AI Engineering Certificate', issuer: 'IBM', year: '2025' }, { name: 'LLM Course', issuer: 'Hugging Face', year: '2025' }],
  thesis: 'Implementation of Shared LoRA Subspaces for Continual Adaptation of Distilled Models and Retrieval-Augmented Systems.',
  openSource: 'Google Agent Development Kit · Unicode NFC normalization and adaptive character-level ROUGE, improving non-English evaluation accuracy from 0% to 90%+ (PR #4131, under review).'

}

export const jsonLd = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.role, email: `mailto:${profile.email}`, url: profile.portfolio, sameAs: [profile.linkedin, profile.github], address: { '@type': 'PostalAddress', addressLocality: 'Berlin', addressCountry: 'DE' } }
