// Mock data for portfolio website

export const personalInfo = {
  name: "AJAY KOMIRISHETTY",
  title: "Senior Software Developer",
  location: "Toronto, ON",
  email: "komirishettyajay@gmail.com",
  phone: "(438) 929-7951",
  linkedin: "https://linkedin.com/in/ajay-komirishetty",
  github: "https://github.com/ajaykomirishetty",
  summary: "Innovative and detail-oriented professional with 6+ years of extensive experience in software engineering in the technology sector. Lead the design and development of scalable applications, focusing on optimizing user engagement and system performance through innovative solutions and automated processes.",
  yearsExperience: "6+",
  projectsCompleted: "15+",
  companiesWorked: "6"
};

export const experiences = [
  {
    id: "1",
    company: "Codalio",
    position: "Senior Software Engineer",
    location: "Toronto, ON",
    duration: "May 2024 - Current",
    startDate: "2024-05",
    endDate: "Present",
    description: "Led the development of an AI-driven project deployment platform, enhancing automation and scalability.",
    responsibilities: [
      "Led the development of an AI-driven project deployment platform, enhancing automation and scalability",
      "Integrated third-party large language models (LLMs) into the platform to power intelligent decision-making during deployment",
      "Revamped the prompting architecture to improve performance, accuracy, and deployment consistency",
      "Designed and implemented a CI/CD pipeline to streamline testing, integration, and release workflows",
      "Implemented Kafka based messaging pipelines to coordinate real-time communication between micro services and ensure fault tolerance"
    ],
    technologies: ["Python", "Ruby on Rails", "React", "TypeScript", "LLMs", "Kafka", "CI/CD"]
  },
  {
    id: "2",
    company: "Alexi",
    position: "Senior Software Engineer",
    location: "Toronto, ON",
    duration: "June 2023 - March 2024",
    startDate: "2023-06",
    endDate: "2024-03",
    description: "Led the development of AI driven chat application for legal professionals.",
    responsibilities: [
      "Led the development of AI driven chat application for legal professionals",
      "Implemented shared authentication system across 2 integrated applications and successfully deployed the solution",
      "Developed a stream based token transfer mechanism to handle real time messaging with in the chat conversations",
      "Integrated OpenAI, Perplexity, and Gemini models to power real AI chat functionality",
      "Implemented a Google Drive like document processing system enabling lawyers to upload unto 10,000 documents simultaneously",
      "Backend services process all files in parallel, where an LLM analyzes and summarizes each document, automatically generating concise descriptions in real time"
    ],
    technologies: ["Python", "Ruby on Rails", "NodeJS", "React", "TypeScript", "OpenAI", "Perplexity", "Gemini", "LLM"]
  },
  {
    id: "3",
    company: "Lexop",
    position: "Software Engineer",
    location: "Montreal, QC",
    duration: "Sept 2021 - May 2024",
    startDate: "2021-09",
    endDate: "2024-05",
    description: "Led the design, development, and optimization of NodeJs applications, with a specific focus on payment integration and client engagement.",
    responsibilities: [
      "Led the design, development, and optimization of NodeJs applications, with a specific focus on payment integration and client engagement",
      "Implemented backend processes and integrated Mixpanel for comprehensive user activity tracking, facilitating prioritization of optimization efforts",
      "Introduced backend auditing for admin pages, enabling change tracking and version control for enhanced security and accountability",
      "Developed a chatbot utilizing OpenAI for the Payment Negotiation project, providing clients with flexible payment options and improving user experience"
    ],
    technologies: ["NodeJS", "Payment Integration", "Mixpanel", "OpenAI", "Backend Auditing"]
  },
  {
    id: "4",
    company: "GameON",
    position: "Software Developer (Part-Time)",
    location: "Vancouver, BC",
    duration: "Sept 2022 - Jan 2024",
    startDate: "2022-09",
    endDate: "2024-01",
    description: "Contributed to a music app project, empowering emerging artists by developing a platform for crowdfunding their music videos.",
    responsibilities: [
      "Contributed to a music app project, empowering emerging artists by developing a platform for crowdfunding their music videos",
      "Developed NodeJs to fetch and display artist information from Spotify, enhancing their profiles on the webpage",
      "Led a migration project that seamlessly transitioned all NodeJs coding and functionality into a proprietary system",
      "Independently harnessed Typescript to develop and code the entire company website"
    ],
    technologies: ["NodeJS", "Spotify API", "TypeScript"]
  },
  {
    id: "5",
    company: "CGI Inc",
    position: "Technical Consultant",
    location: "Sherbrooke, QC",
    duration: "March 2019 - Sept 2021",
    startDate: "2019-03",
    endDate: "2021-09",
    description: "Handled application IT support, addressing software and hardware problems through diagnostics and effective troubleshooting.",
    responsibilities: [
      "Handled application IT support, addressing software and hardware problems through diagnostics and effective troubleshooting",
      "Managed a high call volume to ensure all client tickets were resolved promptly",
      "Earned a promotion to Level 2 within a year, showcasing exceptional technical knowledge and superior customer service skills",
      "Received a Certificate of Recognition for outstanding performance and taking initiative"
    ],
    technologies: ["Technical Support", "Troubleshooting", "Customer Service"]
  },
  {
    id: "6",
    company: "GGK Technologies",
    position: "Associate Software Engineer",
    location: "Hyderabad, India",
    duration: "Dec 2017 - Dec 2019",
    startDate: "2017-12",
    endDate: "2019-12",
    description: "Integrated payment gateways into e-commerce sites and implemented microservices architecture.",
    responsibilities: [
      "Integrated Bambora, Afterpay, eWAY, and SecurePay into e-commerce sites using Laravel for seamless transactions",
      "Implemented microservices architecture principles and patterns to boost system scalability and maintainability",
      "Built RESTful APIs to ensure seamless integration with third-party services",
      "Demonstrated proficiency in relational databases like MongoDB and SQL queries",
      "Collaborated with cross-functional teams to gather requirements, design solutions, and implement features",
      "Identified and resolved a critical bug related to client payment gateways"
    ],
    technologies: ["Laravel", "Bambora", "Afterpay", "eWAY", "SecurePay", "Microservices", "RESTful APIs", "MongoDB", "SQL"]
  }
];

export const skills = {
  languages: [
    { name: "Python", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "TypeScript", level: 90 },
    { name: "Ruby", level: 85 },
    { name: "Java", level: 80 },
    { name: "C#", level: 75 }
  ],
  frameworks: [
    { name: "React", level: 95 },
    { name: "NodeJS", level: 95 },
    { name: "Ruby on Rails", level: 90 },
    { name: "Laravel", level: 85 },
    { name: "Django", level: 80 }
  ],
  databases: [
    { name: "MongoDB", level: 90 },
    { name: "PostgreSQL", level: 85 },
    { name: "MySQL", level: 85 },
    { name: "Redis", level: 80 }
  ],
  devops: [
    { name: "Docker", level: 90 },
    { name: "AWS", level: 85 },
    { name: "CI/CD", level: 85 },
    { name: "Kafka", level: 80 },
    { name: "RabbitMQ", level: 75 }
  ],
  ai: [
    { name: "OpenAI", level: 90 },
    { name: "LLM Integration", level: 90 },
    { name: "Perplexity", level: 85 },
    { name: "Gemini", level: 85 }
  ]
};

export const projects = [
  {
    id: "1",
    title: "Tower Defense - Mobile Game",
    description: "Developed a tower defense strategy game as a final Masters degree project, challenging players to defend a tower from relentless zombie attacks, blending strategic planning with real-time action gameplay.",
    technologies: ["Game Development", "Unity", "C#", "Mobile"],
    category: "Game Development",
    featured: true
  },
  {
    id: "2",
    title: "Expense Tracker",
    description: "Developed an application to track expenses, integrating APIs using Java, consumed in React JS, and built a NodeJs service. Leveraged OCR knowledge to provide numerous coverage options for bills uploaded based on expense summary and number of contributors.",
    technologies: ["Java", "React", "NodeJS", "OCR"],
    category: "Full Stack",
    featured: true
  },
  {
    id: "3",
    title: "Trading Bot",
    description: "Created and tested a trading bot utilizing QuantConnect's algorithmic tools and Python, implementing various trading strategies through paper trading. Successfully deployed these strategies on the Interactive Brokers platform for simulation.",
    technologies: ["Python", "QuantConnect", "Algorithmic Trading"],
    category: "AI/ML",
    featured: true
  }
];

export const education = [
  {
    id: "1",
    degree: "Master of Computer Science",
    institution: "Bishop's University",
    location: "Canada",
    year: "2021",
    type: "Masters"
  },
  {
    id: "2",
    degree: "Bachelor of Engineering",
    institution: "Guru Nanak Institutions Technical",
    location: "India",
    year: "2018",
    type: "Bachelors"
  }
];

export const certifications = [
  {
    id: "1",
    title: "Java Developer",
    issuer: "HackerRank",
    date: "Feb 2021",
    credentialUrl: "https://www.hackerrank.com/certificates/473f36c8134f"
  },
  {
    id: "2",
    title: "C# and .NET Developer",
    issuer: "TestDome",
    date: "May 2020",
    credentialId: "1ac30d84e06b4e50b0e665668e1e8ee7",
    credentialUrl: "https://www.testdome.com/certificates/1ac30d84e06b4e50b0e665668e1e8ee7"
  },
  {
    id: "3",
    title: "Ruby on Rails Developer",
    issuer: "TestDome",
    date: "May 2020",
    credentialId: "baa14134752f450498b62289f8766616",
    credentialUrl: "https://www.testdome.com/certificates/baa14134752f450498b62289f8766616"
  },
  {
    id: "4",
    title: "Contributor for Social Media & Career Building Educational Series",
    issuer: "YouAccel",
    date: "Feb 2021",
    credentialId: "98594459",
    credentialUrl: "https://youaccel.com/certificate.php?certnum=98594459"
  }
];

export const testimonials = [
  {
    id: "1",
    name: "Patrick Clery",
    position: "Full-Stack | Ruby | AI Coder",
    company: "Lexop",
    relationship: "Worked together on the same team",
    date: "May 2, 2024",
    text: "In nearly three years of mentoring and working on teams with Ajay, he has absorbed all the most powerful mindsets, skills, and intuition needed to deliver quality code. He's quick to grab a task from the sprint, do the work, post a pull request, work with the reviewer, then deliver code. That eager work ethic was crucial to our team moving forward when working on features in parallel. Or he can take part in high-level planning and research, then do his part when the team is all working in parallel on the task. Ajay is possibly the friendliest and most appreciative person you'll ever meet in a workplace. His positive attitude not only makes the day brighter but also boosts our entire team's spirit. He's a great pick for a full-stack developer who knows the ropes, works hard, and adds a positive vibe."
  },
  {
    id: "2",
    name: "Michel Jamati",
    position: "Head of Engineering - Collections BU @ Eltropy",
    company: "Lexop",
    relationship: "Managed Ajay directly",
    date: "April 24, 2024",
    text: "I had the pleasure of hiring Ajay when he started out with us at Lexop - he was extremely motivated to learn, develop his skills, and make his mark. During the 3 years he worked with us, Ajay proved to be a perfect culture fit, and implemented a number of improvements in our platform. He was always ready to take on any task, think outside of the box when solving complex problems, and collaborate effectively with his peers. I recommend Ajay to anyone looking for a highly driven Rails developer, who started out as a back-end developer and taught himself React front-end as he went along, on his own time."
  },
  {
    id: "3",
    name: "Aurélien G.",
    position: "Software Engineer at Cisco",
    company: "Lexop",
    relationship: "Managed Ajay directly",
    date: "April 19, 2024",
    text: "Working alongside Ajay, his kindness, creativity, and dedication consistently impressed me. As a backend developer specializing in Ruby on Rails, he brought a unique mix of technical expertise and interpersonal skills to our team. Ajay's creativity shone through in his problem-solving and exploration of new ideas, often suggesting innovative features for our product. His communication skills and eagerness to learn were crucial, particularly in managing third-party integrations and architectural changes. A standout was Ajay's expertise in bug detection and resolution, meticulously documenting issues and collaborating with QA specialists to ensure top-notch application quality. Always ready to assist colleagues, he embodies teamwork and collaboration. I highly recommend Ajay to any team seeking a dedicated and collaborative developer who positively impacts team dynamics. His attention to detail and supportive nature make him a pleasure to work with."
  },
  {
    id: "4",
    name: "Priscilia Enlow",
    position: "Director of People Ops.",
    company: "Lexop",
    relationship: "Worked together on the same team",
    date: "May 1, 2024",
    text: "Ajay is a great team player with good skills. He learn fast and is able to adapt quickly to help. He is an amazing addition for culture. I strongly recommend Ajay as a coworker and a great developer. He self learned many skills."
  },
  {
    id: "5",
    name: "Nataliia Kumeiko",
    position: "Founding Engineer",
    company: "Lexop",
    relationship: "Worked together on the same team",
    date: "April 18, 2024",
    text: "I had the pleasure of working closely with Ajay at Lexop, and I can confidently say he quickly grasped new concepts and wasn't afraid to tackle challenges. He often sought opportunities to collaborate with others and prioritized team goals. All this, together with his positive attitude and flexibility, made him a great team player!"
  },
  {
    id: "6",
    name: "Vickram Bayragee",
    position: "FrontEnd Developer",
    company: "Lexop",
    relationship: "Worked together on the same team",
    date: "April 27, 2024",
    text: "Ajay is one of the best developers I have worked with. Patient, easy to talk to, proficient in his skills and swift to adapt to evolving technologies, I would highly recommend him to any potential employers."
  },
  {
    id: "7",
    name: "Karthik Kasturi",
    position: "Principal Software Engineer",
    company: "GGK Technologies",
    relationship: "Worked together on the same team",
    date: "December 14, 2020",
    text: "I have worked with Ajay during his time at ACS Solutions (GGK Technologies Pvt Ltd), where I witnessed his ability to commit to and deliver objectives within clearly defined timelines. He has great problem solving skills and is a critical thinker. He would be a great addition to any team, supporting and guiding teammates just as well as executing his own tasks."
  },
  {
    id: "8",
    name: "Nishant Patel",
    position: "Head of Engineering at DTiQ",
    company: "GGK Technologies",
    relationship: "Managed Ajay directly",
    date: "October 8, 2020",
    text: "I had the pleasure of working with Ajay during a major rewrite and transformation of the eCommerce platform. Ajay had demonstrated initiative and high care for the tasks assigned to him. He brings a positive attitude, comes out very much motivated, and walks the extra mile to keep clients happy. I am sure that Ajay would be an asset to any organization that he works with."
  },
  {
    id: "9",
    name: "Subash Vantipalli",
    position: "Technology Platform Manager",
    company: "GGK Technologies",
    relationship: "Worked together on the same team",
    date: "January 7, 2020",
    text: "Ajay is an extremely hard working and focused developer. He was able to understand the application quickly and owned up some of modules. His ROR Skills and attention to detail made him a valuable asset to the team."
  },
  {
    id: "10",
    name: "Sai Sreedeep Vallabhneni",
    position: "Staff Software Engineer at Bidgely",
    company: "GGK Technologies",
    relationship: "Worked together on the same team",
    date: "January 4, 2020",
    text: "I had the pleasure of working with Ajay Komirishetty for over a year. I can vouch for his development skills. He is a critical thinker who has no difficulty solving tough problems with ease. He is very skilled in many different technologies such as Ruby on Rails, Javascript and .NET framework."
  },
  {
    id: "11",
    name: "Ganesh Kurcheti",
    position: "Sr SDE @ Salesforce | Ex-Google | Ex-Tesla",
    company: "GGK Technologies",
    relationship: "Worked together on the same team",
    date: "January 2, 2020",
    text: "Ajay is a fantastic professional who brings all of the skills and expertise in web development. It was indeed a beautiful thing to work with him as a software developer for one year at GGK tech. His capability to deliver commitments within a short time with soberness was quite impressive. Besides that, Ajay, with his unwavering confidence, made all team members assured of the best solutions to problems at the workplace even when there were few options to employ. I highly recommend him to the next institutions for web development skills. I hope he will deliver ever more to other workplaces as well."
  }
];
