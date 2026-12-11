/* Portfolio content transcribed and organized from Mazhar's resume. Add new work here. */
window.portfolioContent = {
  name: "Mazhar Ayaz Sayed",
  title: "AI/ML Engineer & Software Development Engineer",
  email: "mazharsayed2306@gmail.com",
  phone: "+91 93256 03307",
  location: "Pune, India",
  profiles: {
    linkedin: "https://www.linkedin.com/in/saymazhar",
    github: "https://github.com/Saymazhar"
  },
  education: [
    {
      period: "2023 — 2025",
      institution: "Indraprastha Institute of Information Technology, Delhi",
      short: "IIIT Delhi",
      degree: "M.Tech. in Computer Science and Engineering",
      scoreLabel: "GPA",
      score: "7.8 / 10",
      mark: "IIITD"
    },
    {
      period: "2018 — 2022",
      institution: "Shri Chhatrapati Shivaji Maharaj College of Engineering",
      short: "SCSMCOE",
      degree: "B.E. in Computer Science and Engineering",
      scoreLabel: "CGPA",
      score: "8.35 / 10",
      mark: "BE"
    }
  ],
  experience: [
    {
      period: "Sep 2025 — Present",
      company: "Tata Research Development and Design Centre",
      short: "TRDDC",
      role: "AI/ML Engineer",
      location: "Pune, India",
      mark: "T",
      projects: [
        {
          name: "CPASS — Compliance & Penalty Assessment",
          problem: "Enterprises across jurisdictions face growing regulatory complexity and costly external compliance consulting.",
          solution: "Engineered an in-house LLM-driven platform for regulatory assessment. Built an LLM + SetFit pipeline for clause extraction, obligation / prohibition / permission classification, and structured extraction of actors, conditions, timelines, and penalties.",
          stack: ["LLMs", "SetFit", "NLP"]
        },
        {
          name: "Obligation-to-Policy Mapping",
          problem: "As regulatory obligations evolve, teams need to know whether their internal policies still meet each requirement and where gaps remain.",
          solution: "Designed a semantic + LLM mapping system that checks enterprise policies against evolving obligations and flags missing, incorrect, and partially matched policies.",
          stack: ["LLMs", "Semantic Search", "Policy Analysis"]
        },
        {
          name: "Consultant Obligation Validation",
          problem: "Consultant-provided obligation lists may be incomplete or outdated, and missed obligations can expose an organization to penalties.",
          solution: "Built an independent validation pipeline that compares consultant-provided obligations with authoritative regulatory sources and surfaces missing or outdated obligations.",
          stack: ["Regulatory Sources", "Validation", "Compliance"]
        },
        {
          name: "AI Model Governance & Approval Automation",
          problem: "Unrestricted AI adoption creates security, compliance, and governance risks, while manual approvals repeat reviews and delay decisions.",
          solution: "Engineered an end-to-end model-request evaluation and approval-routing system using FastAPI, SQL, JWT-authenticated access, and the Hugging Face API. It surfaces prior decisions and recommends approved alternatives to reduce duplicate reviews.",
          stack: ["FastAPI", "SQL", "JWT", "Hugging Face API"]
        },
        {
          name: "LLM Retrieval Optimization",
          problem: "Poor retrieval quality limits the accuracy and usefulness of enterprise RAG systems.",
          solution: "Researched chunking strategies and evaluation frameworks to improve retrieval precision and context relevance.",
          stack: ["RAG", "LLMs", "Retrieval Evaluation"]
        }
      ]
    },
    {
      period: "Jan 2025 — Jul 2025",
      company: "STMicroelectronics",
      short: "ST",
      role: "Software Developer Intern",
      location: "Greater Noida, India",
      mark: "ST",
      projects: [
        {
          name: "Meeting Workflow & Reporting Automation",
          problem: "Manual meeting scheduling and fragmented reporting limited operational efficiency and timely decision-making.",
          solution: "Automated meeting workflows with Power Automate and SharePoint, built REST / SOA APIs with WebMethods, and created real-time Power BI dashboards.",
          stack: ["Power Automate", "SharePoint", "WebMethods", "Power BI"]
        }
      ]
    }
  ],
  skills: [
    { icon: "</>", title: "Programming languages", items: ["C", "C++", "Python", "SQL"], image: "assets/skills-languages.svg" },
    { icon: "◈", title: "Machine learning & AI", items: ["Deep Learning", "Transformers", "LLMs", "RAG", "NLP", "Semantic Search", "Prompt Engineering"], image: "assets/skills-ai.svg" },
    { icon: "✳", title: "GenAI frameworks", items: ["LangChain", "LangGraph", "CrewAI", "Hugging Face Transformers", "Hugging Face API", "FAISS"], image: "assets/skills-genai.svg" },
    { icon: "▦", title: "Frameworks & libraries", items: ["PyTorch", "TensorFlow", "Django", "Scikit-learn", "Pandas", "NumPy"], image: "assets/skills-libraries.svg" },
    { icon: "⌘", title: "Backend & databases", items: ["FastAPI", "REST APIs", "SQL", "MongoDB", "JWT Authentication"], image: "assets/skills-backend.svg" },
    { icon: "⌁", title: "Systems & performance", items: ["Linux", "Multithreading", "Parallel Programming", "Object-Oriented Design", "Data Structures & Algorithms"], image: "assets/skills-systems.svg" },
    { icon: "↗", title: "Tools", items: ["Git", "Docker", "WebMethods", "Power BI"], image: "assets/skills-tools.svg" }
  ],
  personalProjects: [
    {
      number: "01", name: "YouTube GenAI Summarizer & Q&A System", category: "GENERATIVE AI · PERSONAL PROJECT",
      problem: "Long-form videos take time to search and review when someone needs one specific answer or takeaway.",
      description: "A video understanding workflow that extracts transcripts, generates summaries, and answers context-aware questions across long-form videos. An embeddings + FAISS retrieval pipeline supports grounded Q&A, and the system generates a set of ten questions to reinforce comprehension.",
      stack: ["Python", "LangChain", "LLMs", "FAISS", "NLP"], image: "assets/youtube-genai.svg", imageAlt: "Video summary and question-answering dashboard illustration",
      link: "https://github.com/Saymazhar/Rag/tree/main/Youtube_Project", linkLabel: "VIEW ON GITHUB"
    },
    {
      number: "02", name: "Intelligent Learning Navigator for GATE Aspirants", category: "RAG · JAN 2024 — MAY 2024",
      problem: "Students struggle to find relevant explanations and study material across large collections of educational content.",
      description: "An educational content retrieval system with a RAG-based knowledge navigator and LLM-powered chatbot. Built with LangChain and FAISS, with prompt tuning for faster, context-aware access to learning material.",
      stack: ["Django", "Python", "LangChain", "Google Generative AI", "FAISS"], image: "assets/learning-navigator.svg", imageAlt: "Connected learning path and knowledge navigator illustration"
    },
    {
      number: "03", name: "Custom Linux Shell", category: "SYSTEMS PROGRAMMING · JAN 2024",
      problem: "Recursive file operations across nested directories can make everyday file management cumbersome and slow.",
      description: "Built a custom C++ shell for Linux with file operations including cd, ls, cp, mv and rm, plus recursion and wildcard handling. Added multithreaded recursive file operations and benchmarked them against a single-threaded approach.",
      stack: ["C++", "Linux", "Multithreading", "File Systems"], image: "assets/linux-shell.svg", imageAlt: "Custom Linux terminal and multithreaded task flow illustration"
    },
    {
      number: "04", name: "CloudDrive Plus", category: "ANDROID · JAN 2024 — APR 2024",
      problem: "Unused files continue taking up device storage, but cloud uploads must respect battery and network limits.",
      description: "A three-person Android project that offloads files unused for more than 30 days to cloud storage, freeing local storage by up to 30%. Designed the UI and implemented network operations, backup and restore, and battery-aware scheduling; uploads run only on Wi-Fi when battery is above 20%, with options to move files and clear local copies.",
      stack: ["Kotlin", "Firebase", "Jetpack Compose", "Android Studio"], image: "assets/clouddrive-plus.svg", imageAlt: "Mobile cloud storage interface showing file transfer and storage savings"
    },
    {
      number: "05", name: "Review Summarization using GPT-2", category: "NLP · APR 2024 — MAY 2024",
      problem: "Reading large volumes of customer reviews makes it difficult to quickly understand the most useful feedback.",
      description: "Fine-tuned GPT-2 on the Amazon Fine Food Reviews dataset. Prepared review and summary text, tuned model hyperparameters, and evaluated generated summaries using ROUGE scores. Guided by Dr. Rajiv Rajn Shah.",
      stack: ["Hugging Face Transformers", "PyTorch", "GPT-2", "ROUGE"], image: "assets/review-summarization.svg", imageAlt: "Customer review cards flowing into a concise generated summary"
    },
    {
      number: "06", name: "Allergen Data Scraping & Organization", category: "RESEARCH DATA · JAN 2024 — DEC 2024",
      problem: "Allergen data is distributed across different online sources, making it difficult to collect and analyze consistently.",
      description: "Collected and organized 12,096+ allergen records from COMPARE, UniProt and AllergenOnline using Selenium and BeautifulSoup. Cleaned and structured the data, then extracted features with ProtBERT, ProGPT, ESM and AlphaFold for allergen analysis. Guided by Dr. Ganesh Bagler, Complex Systems Laboratory.",
      stack: ["Selenium", "BeautifulSoup", "Pandas", "ProtBERT", "ESM", "AlphaFold"], image: "assets/allergen-data.svg", imageAlt: "Structured protein and allergen research data illustration"
    }
  ]
};
