export const personal = {
  name: "Mohammed Junaid Khan",
  title: "Java Full Stack Developer",
  email: "Junaidkhan91020@gmail.com",
  github: "https://github.com/mohammedjunaidkhan990-del",
  linkedin: "https://www.linkedin.com/in/mohammed-junaid-khan/",
  bio: "Java Full Stack Developer with 1+ year experience building scalable microservices and modern web applications.",
};

export const objective = `Java Full Stack Developer with 1+ year experience in building scalable microservices using Spring Boot, Spring Cloud, and React.js. Skilled in REST API development, distributed systems, and database design using MySQL. Hands-on experience in AI/LLM integration using Spring AI, RAG, embeddings, and vector search. Experienced in JWT-based authentication, API Gateway, and service discovery using Eureka.`;

export const education = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Presidency University, Bangalore",
    year: "June 2025",
    score: "81%",
  },
  {
    degree: "12th Grade",
    institution: "Sri Vasavi Composite PU College, Ballari",
    year: "",
    score: "85.5%",
  },
];

export const experience = [
  {
    company: "Capgemini India",
    role: "Software Developer",
    period: "Feb 2025 – Present",
    note: "Intern Feb–Jul 2025 → Full-time Jul 2025–Present",
    points: [
      "Microservices-based e-commerce app using Spring Boot, Spring Cloud, React.js",
      "Responsive UI for product browsing, cart, and order workflows",
      "MySQL with JPA/Hibernate, Flyway migrations, Redis caching",
      "JWT authentication and role-based authorization",
      "Transitioned from intern to full-time developer",
    ],
  },
];

export const skills = [
  { category: "Languages", items: ["Java", "JavaScript", "SQL"] },
  { category: "Frontend", items: ["React.js", "HTML", "CSS", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Spring Boot", "Spring MVC", "REST APIs"] },
  { category: "Microservices", items: ["Spring Cloud", "Eureka", "Feign Client", "API Gateway"] },
  { category: "AI & LLM", items: ["Spring AI", "RAG", "Embeddings", "Vector Search", "Prompt Engineering"] },
  { category: "Databases", items: ["MySQL", "MongoDB"] },
  { category: "Tools", items: ["Git", "Maven", "Postman", "Redis", "Flyway"] },
  { category: "Event Streaming", items: ["Apache Kafka"] },
];

export const projects = [
  {
    name: "SpringSweets — Indian Sweets E-Commerce",
    tagline: "Full microservices e-commerce platform for Indian sweets with AI translation.",
    image: "/src/assets/SpringSweets.jpg",
    tech: [
      "Spring Boot", "Spring Cloud", "Eureka", "Feign", "API Gateway",
      "React 19", "Vite", "MySQL", "Hibernate", "Spring Security",
      "JWT", "Redis", "Stripe", "Cloudinary", "Flyway", "Resilience4j",
      "Tailwind CSS", "Framer Motion",
    ],
    github: "https://github.com/mohammedjunaidkhan990-del/SpringSweets",
    points: [
      "Full microservices architecture with 8 services: AuthService, CustomerService, ProductService, CategoryService, CartService, PaymentService, Eureka Server, API Gateway",
      "JWT authentication with gateway-level role-based authorization",
      "Stripe payment integration with email receipts via JavaMail",
      "Cloudinary image upload, Flyway DB migrations, Redis caching, Resilience4j circuit breaker",
      "Multilingual product support using Spring AI translation",
    ],
  },
  {
    name: "RAG AI-Powered HR Assistant",
    tagline: "Natural language HR queries powered by RAG, Azure OpenAI GPT, and vector search.",
    image: "/src/assets/RAG_PROJECT.jpg",
    tech: [
      "Spring Boot", "Spring AI", "LangChain4j", "Azure OpenAI (GPT)",
      "AllMiniLM-L6-v2", "In-Memory Vector Store", "JWT", "React", "Vite",
    ],
    github: "https://github.com/mohammedjunaidkhan990-del/RAG_PROJECT",
    points: [
      "Employees can query leave balance, salary, payslips, performance reviews and HR policies using natural language",
      "HR PDFs chunked and embedded using AllMiniLM-L6-v2, stored in an In-Memory Vector Store",
      "Cosine similarity search retrieves relevant chunks and passes them to Azure OpenAI GPT",
      "JWT-secured backend with React frontend",
    ],
  },
  {
    name: "Multi-Agent AI Career Platform",
    tagline: "4 specialized AI agents for career guidance with LLM-based intent routing.",
    image: "/src/assets/MULTI_AGENT.jpg",
    tech: [
      "Java 17", "Spring Boot 3", "LangChain4j", "Azure OpenAI (GPT)",
      "Spring Cloud Gateway", "Netflix Eureka", "MongoDB", "Spring Security",
      "JWT", "React", "Axios", "Lucide Icons",
    ],
    github: "https://github.com/mohammedjunaidkhan990-del/MULTI_AGENT",
    points: [
      "4 specialized AI agents: Skill Gap Advisor, Mock Interviewer, Salary Advisor, and Master Agent for LLM-based intent routing",
      "Master Agent classifies user intent via LLM and routes to the right specialist agent",
      "Interview state machine persists session across stateless LLM calls using MongoDB",
      "JWT access + refresh token rotation every 15 min, BCrypt passwords, role-based Gateway security",
    ],
  },
];

export const certifications = [
  {
    title: "Apache Kafka for Developers",
    issuer: "Udemy",
    link: "https://drive.google.com/file/d/1LJSn0qwPPhT3k1PUihTN2rsYktLXT4Fa/view",
  },
  {
    title: "Generative AI with Spring AI",
    issuer: "Udemy",
    link: "https://drive.google.com/file/d/1JPauljVohuraPl9plT2WuQiF8OXFwJXS/view",
  },
  {
    title: "System Design",
    issuer: "Udemy",
    link: "https://drive.google.com/file/d/1msqYkYDrCKa1mx8P8LkCkXrApH35GN0W/view",
  },
];
