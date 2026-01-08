import { Monitor, Server, Database, Code, Palette, BookOpen, Terminal, GitBranch, Layout, LineChart, 
  Smartphone, Cloud, Zap, Anchor, Figma, Chrome } from 'lucide-react';
import { Skill } from '../types';

export const skillsData: Record<string, Skill[]> = {
  frontend: [
    { name: "React", level: 95, icon: Code, description: "Building efficient and reusable UI components" },
    { name: "TypeScript", level: 90, icon: Code, description: "Type-safe JavaScript development" },
    { name: "Next.js", level: 85, icon: Zap, description: "Server-side rendering and static site generation" },
    { name: "Tailwind CSS", level: 90, icon: Layout, description: "Utility-first CSS framework" },
    { name: "Redux", level: 85, icon: Anchor, description: "State management for complex applications" },
    { name: "JavaScript", level: 95, icon: Code, description: "ES6+ features and browser APIs" },
    { name: "HTML5/CSS3", level: 90, icon: Layout, description: "Modern markup and styling" },
    { name: "Responsive Design", level: 95, icon: Smartphone, description: "Multi-device compatible interfaces" }
  ],
  
  backend: [
    { name: "Node.js", level: 85, icon: Server, description: "Server-side JavaScript runtime" },
    { name: "Express", level: 80, icon: Server, description: "Web application framework for Node.js" },
    { name: "REST API", level: 90, icon: Server, description: "RESTful API design and implementation" },
    { name: "GraphQL", level: 75, icon: Server, description: "Query language for APIs" },
    { name: "Firebase", level: 85, icon: Cloud, description: "Backend-as-a-Service platform" },
    { name: "Authentication", level: 80, icon: Server, description: "OAuth, JWT, and session management" }
  ],
  
  databases: [
    { name: "MongoDB", level: 85, icon: Database, description: "NoSQL document database" },
    { name: "MySQL", level: 75, icon: Database, description: "Relational database management" },
    { name: "PostgreSQL", level: 70, icon: Database, description: "Advanced open source database" },
    { name: "Redis", level: 65, icon: Database, description: "In-memory data structure store" }
  ],
  
  design: [
    { name: "UI/UX Design", level: 85, icon: Palette, description: "Creating intuitive user interfaces" },
    { name: "Figma", level: 90, icon: Figma, description: "Collaborative interface design" },
    { name: "Responsive Design", level: 90, icon: Layout, description: "Multi-device layouts" },
    { name: "Design Systems", level: 85, icon: Palette, description: "Consistent component libraries" },
    { name: "Animation", level: 80, icon: Palette, description: "Motion design for web interfaces" }
  ],
  
  languages: [
    { name: "JavaScript", level: 95, icon: Code, description: "ES6+ and beyond" },
    { name: "TypeScript", level: 90, icon: Code, description: "Strongly typed JavaScript" },
    { name: "HTML5", level: 95, icon: Code, description: "Semantic markup" },
    { name: "CSS3", level: 90, icon: Code, description: "Modern styling techniques" },
    { name: "Python", level: 75, icon: Code, description: "Data processing and automation" },
    { name: "SQL", level: 80, icon: Code, description: "Database querying and management" }
  ],
  
  tools: [
    { name: "Git & GitHub", level: 90, icon: GitBranch, description: "Version control and collaboration" },
    { name: "Webpack", level: 85, icon: Terminal, description: "Module bundling" },
    { name: "Jest", level: 80, icon: Terminal, description: "JavaScript testing" },
    { name: "CI/CD", level: 75, icon: Terminal, description: "Automated deployment pipelines" },
    { name: "Docker", level: 70, icon: Terminal, description: "Containerization" },
    { name: "VS Code", level: 95, icon: Terminal, description: "Code editing and extensions" },
    { name: "Chrome DevTools", level: 90, icon: Chrome, description: "Frontend debugging and optimization" },
    { name: "Analytics", level: 80, icon: LineChart, description: "User behavior tracking and analysis" }
  ]
};