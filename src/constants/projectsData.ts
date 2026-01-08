import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description: "A comprehensive dashboard for e-commerce businesses with real-time analytics, inventory management, and order processing capabilities.",
    image: "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "web",
    date: "2023",
    technologies: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Chart.js", "Firebase"],
    features: [
      "Real-time sales analytics and reporting",
      "Inventory management system",
      "Order processing workflow",
      "Customer data management",
      "Multi-role user access control"
    ],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    challenges: "One of the main challenges was implementing real-time data synchronization across multiple views while maintaining performance. I solved this by implementing efficient state management with Redux and selective component rendering.",
    screenshots: [
      "https://images.pexels.com/photos/6956183/pexels-photo-6956183.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/5632398/pexels-photo-5632398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ]
  },
  {
    id: 2,
    title: "Health & Fitness App",
    description: "A mobile application for tracking workouts, nutrition, and personal health metrics with customized workout plans and meal recommendations.",
    image: "https://images.pexels.com/photos/4498362/pexels-photo-4498362.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "mobile",
    date: "2022",
    technologies: ["React Native", "Expo", "Redux", "Node.js", "MongoDB", "Express"],
    features: [
      "Personalized workout tracking",
      "Nutrition and meal planning",
      "Progress visualization with charts",
      "Custom workout plan generator",
      "Social sharing capabilities"
    ],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    challenges: "Building an algorithm that could generate personalized workout plans based on user goals, available equipment, and fitness level was particularly challenging. I implemented a rule-based system that adapts to user feedback and progress over time.",
    screenshots: [
      "https://images.pexels.com/photos/4498464/pexels-photo-4498464.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/4498318/pexels-photo-4498318.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ]
  },
  {
    id: 3,
    title: "Task Management System",
    description: "A collaborative task management platform with real-time updates, Kanban boards, and time tracking for teams and individuals.",
    image: "https://images.pexels.com/photos/6804595/pexels-photo-6804595.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "web",
    date: "2022",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Socket.io", "Tailwind CSS"],
    features: [
      "Drag-and-drop Kanban boards",
      "Real-time collaboration",
      "Time tracking and reporting",
      "Task dependencies and relationships",
      "Automated notifications and reminders"
    ],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    challenges: "Implementing real-time updates across multiple users while maintaining data consistency was challenging. I used Socket.io for live updates and implemented optimistic UI updates with server reconciliation.",
    screenshots: [
      "https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ]
  },
  {
    id: 4,
    title: "Travel Planner App",
    description: "An all-in-one travel planning application that helps users organize trips, discover destinations, and collaborate on itineraries.",
    image: "https://images.pexels.com/photos/3935702/pexels-photo-3935702.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "mobile",
    date: "2021",
    technologies: ["React Native", "GraphQL", "Apollo Client", "Node.js", "MongoDB", "AWS"],
    features: [
      "Interactive trip planning",
      "Destination discovery and recommendations",
      "Collaborative itinerary building",
      "Offline access to travel documents",
      "Real-time travel alerts and updates"
    ],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    challenges: "Building an offline-first application that synchronizes data when connectivity is restored was a significant challenge. I implemented a local-first architecture with background synchronization.",
    screenshots: [
      "https://images.pexels.com/photos/7412095/pexels-photo-7412095.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/4553170/pexels-photo-4553170.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ]
  },
  {
    id: 5,
    title: "Financial Dashboard",
    description: "A comprehensive financial management dashboard for personal and small business use with budgeting, expense tracking, and forecasting features.",
    image: "https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "web",
    date: "2021",
    technologies: ["React", "D3.js", "Node.js", "Express", "MySQL", "Redux", "Plaid API"],
    features: [
      "Bank account integration",
      "Automated expense categorization",
      "Budget planning and tracking",
      "Financial forecasting",
      "Custom financial reports and exports"
    ],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    challenges: "Securely integrating with banking APIs while ensuring user data privacy was a key challenge. I implemented a secure token-based system that doesn't store sensitive financial credentials.",
    screenshots: [
      "https://images.pexels.com/photos/5980740/pexels-photo-5980740.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/6693655/pexels-photo-6693655.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ]
  },
  {
    id: 6,
    title: "Educational Platform",
    description: "An interactive learning platform with courses, quizzes, and progress tracking for students and educators.",
    image: "https://images.pexels.com/photos/5905700/pexels-photo-5905700.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "web",
    date: "2020",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Socket.io", "AWS S3"],
    features: [
      "Interactive course content delivery",
      "Real-time quizzes and assessments",
      "Progress tracking and analytics",
      "Discussion forums and peer feedback",
      "Certificate generation upon completion"
    ],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    challenges: "Creating an engaging and interactive learning experience that maintains student interest was the main challenge. I implemented gamification elements and interactive content to increase engagement.",
    screenshots: [
      "https://images.pexels.com/photos/5905445/pexels-photo-5905445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ]
  },
  {
    id: 7,
    title: "Social Media Analytics Tool",
    description: "A comprehensive analytics dashboard for social media managers to track engagement, audience demographics, and content performance.",
    image: "https://images.pexels.com/photos/5849577/pexels-photo-5849577.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "web",
    date: "2020",
    technologies: ["React", "D3.js", "Node.js", "PostgreSQL", "Twitter API", "Facebook API", "Instagram API"],
    features: [
      "Cross-platform social media analytics",
      "Audience demographic insights",
      "Content performance metrics",
      "Competitor analysis tools",
      "Automated reporting and exports"
    ],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    challenges: "Integrating with multiple social media APIs with different rate limits and data structures was challenging. I built a unified data model and caching system to handle these discrepancies efficiently.",
    screenshots: [
      "https://images.pexels.com/photos/5849578/pexels-photo-5849578.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/5849574/pexels-photo-5849574.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ]
  },
  {
    id: 8,
    title: "Smart Home Control System",
    description: "An IoT application for controlling and monitoring smart home devices with automation capabilities and energy usage tracking.",
    image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "mobile",
    date: "2019",
    technologies: ["React Native", "Node.js", "MQTT", "AWS IoT", "MongoDB", "Express"],
    features: [
      "Unified control of multiple smart home devices",
      "Automated routines and scheduling",
      "Energy usage monitoring and optimization",
      "Voice command integration",
      "Security camera feeds and alerts"
    ],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    challenges: "Ensuring reliable communication with various IoT devices using different protocols was a major challenge. I implemented an adapter pattern to standardize device interactions and improve reliability.",
    screenshots: [
      "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ]
  }
];