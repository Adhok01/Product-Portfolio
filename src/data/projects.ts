export interface ProjectDetail {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  bannerImage: string;
  githubUrl: string;
  liveUrl: string;
  techStack: {
    category: string;
    items: string[];
  }[];
  problemStatement: string;
  solution: string;
  features: {
    title: string;
    description: string;
    icon?: string;
  }[];
  architecture: {
    description: string;
    imageUrl?: string;
  };
  screenshots: {
    url: string;
    caption: string;
  }[];
  challenges: string[];
  learnings: string[];
  futureImprovements: string[];
  category: string;
}

export const projectsData: Record<string, ProjectDetail> = {
  "ai-chatbot": {
    slug: "ai-chatbot",
    title: "AI ChatBot (LLM Powered)",
    tagline: "Intelligent conversational agent powered by state-of-the-art Large Language Models.",
    description: "An advanced chatbot designed to provide human-like interactions, using RAG (Retrieval-Augmented Generation) to ground responses in specific datasets.",
    bannerImage: "/projects/chatbot-banner.jpg",
    githubUrl: "https://github.com/Adhok01/AI-ChatBot-LLM-Powered-",
    liveUrl: "https://github.com/Adhok01/AI-ChatBot-LLM-Powered-",
    category: "AI",
    techStack: [
      { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Framer Motion"] },
      { category: "Backend", items: ["Node.js", "FastAPI", "Python"] },
      { category: "AI/ML", items: ["OpenAI GPT-4", "LangChain", "Pinecone Vector DB"] },
      { category: "Deployment", items: ["Vercel", "AWS Lambda"] },
    ],
    problemStatement: "Traditional chatbots often provide generic or hallucinated answers when asked about specific, private, or niche datasets.",
    solution: "Implemented a RAG pipeline that indexes documentation into a vector database, allowing the LLM to retrieve relevant context before generating an answer.",
    features: [
      { title: "Context Awareness", description: "Remembers previous parts of the conversation for coherent multi-turn dialogue." },
      { title: "Document Grounding", description: "Upload PDFs or link URLs to train the chatbot on specific data instantly." },
      { title: "Streaming Responses", description: "Real-time token streaming for a natural typing feel." },
    ],
    architecture: {
      description: "User Input -> Embedding Model -> Vector Search -> Context Injection -> LLM Completion -> User UI",
    },
    screenshots: [
      { url: "/projects/chatbot-1.jpg", caption: "Main Chat Interface" },
      { url: "/projects/chatbot-2.jpg", caption: "Knowledge Base Management" },
    ],
    challenges: [
      "Optimizing vector search latency for large datasets.",
      "Handling edge cases in LLM hallucinations.",
    ],
    learnings: [
      "Deep understanding of prompt engineering and context window management.",
      "Experience with vector databases and semantic search.",
    ],
    futureImprovements: [
      "Adding support for multi-modal inputs (images/audio).",
      "Implementing fine-tuned local models for better privacy.",
    ],
  },
  "phishing-detection": {
    slug: "phishing-detection",
    title: "Phishing Domain Detection",
    tagline: "Proactive web security using Machine Learning to identify malicious domains.",
    description: "A security tool that analyzes URL features and metadata to predict whether a domain is used for phishing attacks.",
    bannerImage: "/projects/phishing-banner.jpg",
    githubUrl: "https://github.com/Adhok01/phishing_domain_detection",
    liveUrl: "https://github.com/Adhok01/phishing_domain_detection",
    category: "Data Science",
    techStack: [
      { category: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
      { category: "Backend", items: ["Flask", "Python"] },
      { category: "AI/ML", items: ["Scikit-Learn", "Random Forest", "XGBoost", "Pandas"] },
      { category: "Deployment", items: ["Heroku"] },
    ],
    problemStatement: "Phishing attacks are becoming increasingly sophisticated, bypassing traditional blacklist-based security measures.",
    solution: "Developed a predictive model that looks at 30+ lexical and structural features of a URL to detect malicious patterns even in new, unseen domains.",
    features: [
      { title: "Feature Extraction", description: "Automatically extracts lexical, DNS, and host-based features from any URL." },
      { title: "High Accuracy", description: "Achieved 96%+ accuracy using an ensemble of Random Forest and XGBoost." },
      { title: "Real-time Analysis", description: "Instant classification via a lightweight web interface." },
    ],
    architecture: {
      description: "URL -> Feature Extractor -> ML Model -> Probability Score -> Safety Verdict",
    },
    screenshots: [
      { url: "/projects/phishing-1.jpg", caption: "Dashboard showing threat levels" },
    ],
    challenges: [
      "Dealing with imbalanced datasets where legitimate domains far outnumber phishing ones.",
      "Evasion techniques used by attackers like URL shortening and redirection.",
    ],
    learnings: [
      "Feature engineering is more critical than model selection for security tasks.",
      "How to deploy ML models as scalable APIs.",
    ],
    futureImprovements: [
      "Browser extension for real-time protection.",
      "Deep learning implementation for raw URL sequence analysis.",
    ],
  },
  "burger-king-clone": {
    slug: "burger-king-clone",
    title: "Burger King Website Clone",
    tagline: "High-fidelity recreation of a global fast-food interface.",
    description: "A comprehensive clone of the Burger King web experience, focusing on complex layouts, interactive menus, and responsive design systems.",
    bannerImage: "/projects/bk-banner.jpg",
    githubUrl: "https://github.com/Adhok01/Burger-King-Website-",
    liveUrl: "https://github.com/Adhok01/Burger-King-Website-",
    category: "Web Apps",
    techStack: [
      { category: "Frontend", items: ["TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"] },
      { category: "Backend", items: ["Sanity.io", "Node.js"] },
      { category: "Tools", items: ["Figma", "Vercel"] },
    ],
    problemStatement: "Replicating a large-scale enterprise website requires deep understanding of layout components and state management for complex menus.",
    solution: "Built using a modular component architecture with Tailwind CSS for pixel-perfect styling and Framer Motion for smooth UI transitions.",
    features: [
      { title: "Interactive Menu", description: "Dynamic filtering and categorization of food items." },
      { title: "Responsive Cart", description: "Full shopping cart functionality with local storage persistence." },
      { title: "Animated UI", description: "Smooth transitions between pages and menu sections." },
    ],
    architecture: {
      description: "React Components -> Global State -> Headless CMS -> Vercel Edge Functions",
    },
    screenshots: [],
    challenges: ["Handling complex nested navigation on mobile devices."],
    learnings: ["Advanced Tailwind CSS techniques for responsive layouts."],
    futureImprovements: ["Integrating a real payment gateway like Stripe."],
  },
  "product-portfolio": {
    slug: "product-portfolio",
    title: "Modern Product Portfolio",
    tagline: "A premium SaaS-inspired showcase for digital products.",
    description: "The very portfolio you are browsing! Designed to showcase AI products and case studies with a premium, high-contrast aesthetic.",
    bannerImage: "/projects/portfolio-banner.jpg",
    githubUrl: "https://github.com/Adhok01/Product-Portfolio",
    liveUrl: "https://github.com/Adhok01/Product-Portfolio",
    category: "Web Apps",
    techStack: [
      { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", items: ["Server Components", "API Routes"] },
      { category: "Design", items: ["Framer Motion", "Lucide Icons"] },
    ],
    problemStatement: "Generic portfolios fail to tell the story behind complex AI and product management projects.",
    solution: "Created a narrative-driven layout with dedicated detail pages for each project to highlight problem-solving and impact.",
    features: [
      { title: "Dynamic Routing", description: "Automatic generation of project pages from data files." },
      { title: "Glassmorphism UI", description: "Modern, layered design with subtle blur and glow effects." },
    ],
    architecture: {
      description: "Next.js App Router -> Dynamic Pages -> Framer Motion -> Tailwind CSS",
    },
    screenshots: [],
    challenges: ["Maintaining performance while using heavy animations."],
    learnings: ["Next.js 15 App Router best practices."],
    futureImprovements: ["Adding a blog section for product management insights."],
  },
  "portfolio-v1": {
    slug: "portfolio-v1",
    title: "Personal Portfolio v1",
    tagline: "My first step into professional web presence.",
    description: "A clean, foundational portfolio built to showcase my early journey into software development.",
    bannerImage: "/projects/v1-banner.jpg",
    githubUrl: "https://github.com/Adhok01/Portfolio",
    liveUrl: "https://github.com/Adhok01/Portfolio",
    category: "Web Apps",
    techStack: [
      { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
    ],
    problemStatement: "Needed a centralized place to host my initial projects.",
    solution: "Simple, effective React application with a focus on core web technologies.",
    features: [
      { title: "Project Grid", description: "Clean display of early coding work." },
    ],
    architecture: {
      description: "React -> GitHub Pages",
    },
    screenshots: [],
    challenges: ["Learning the basics of React state management."],
    learnings: ["Solidified understanding of the DOM and CSS layouts."],
    futureImprovements: ["Migrating all old projects to the new Next.js platform."],
  },
  "legacy-portfolio": {
    slug: "legacy-portfolio",
    title: "Legacy Portfolio",
    tagline: "The roots of my digital identity.",
    description: "An early iteration exploring different design patterns and CSS frameworks.",
    bannerImage: "/projects/legacy-banner.jpg",
    githubUrl: "https://github.com/Adhok01/my-portfolio",
    liveUrl: "https://github.com/Adhok01/my-portfolio",
    category: "Web Apps",
    techStack: [
      { category: "Frontend", items: ["JavaScript", "Tailwind CSS"] },
    ],
    problemStatement: "Experimenting with CSS frameworks to speed up development.",
    solution: "Built a fast, lightweight site using Tailwind CSS's utility classes.",
    features: [
      { title: "Utility First", description: "Heavy use of Tailwind for rapid prototyping." },
    ],
    architecture: {
      description: "Static HTML/JS -> Tailwind JIT",
    },
    screenshots: [],
    challenges: ["Structuring utility classes for maintainability."],
    learnings: ["The power of utility-first CSS."],
    futureImprovements: ["None - preserved as a historical record."],
  },
};
