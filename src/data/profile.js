/**
 * Single Source of Truth for Mukesh Kumar S — Data Science Portfolio
 * Updated with verified Coursera Python for Everybody credentials, GitHub/LinkedIn,
 * 8th Semester academic status, Smart Campus Hub (GENIS Hackathon), expanded honest skills,
 * and a clearly separated Recommended Certifications roadmap.
 */
export const PROFILE = {
  name: "Mukesh Kumar S",
  shortName: "MK",
  rollNumber: "CB.PS.I5DAS23111",
  headline: "Data Science Student | Aspiring Data Scientist",
  location: "Tiruvannamalai, Tamil Nadu, India",
  email: "mukesh01726@gmail.com",
  phone: "+91 7010158625",
  phoneHref: "tel:+917010158625",
  availability: "Open to Data Science Internships",

  // Verified profile links
  social: {
    github: {
      label: "GitHub",
      handle: "@mukesh1726",
      url: "https://github.com/mukesh1726",
    },
    linkedin: {
      label: "LinkedIn",
      handle: "Mukesh Kumar S",
      url: "https://www.linkedin.com/in/mukesh-kumar-a71b933a8/",
    },
  },

  // Privacy gate: keep updated resume PDF private until you explicitly approve public hosting.
  // Once approved, copy Mukesh-Kumar-S-Resume-Updated.pdf to public/resume/ and set publicPdfUrl.
  resume: {
    publicPdfUrl: "./public/resume/Mukesh-Kumar-S-Resume.pdf",
    filename: "Mukesh-Kumar-S-Resume.pdf",
  },

  education: {
    degree: "Integrated MSc Data Science",
    institution: "Amrita Vishwa Vidyapeetham",
    campus: "Coimbatore, Tamil Nadu",
    currentSemester: "8th Semester",
    semesterNote: "Updated to 8th Semester (editable in src/data/profile.js)",
    coursework: [
      "Machine Learning",
      "Probability & Statistics",
      "Database Management Systems",
      "Operating Systems",
      "Data Structures",
      "Deep Learning",
      "Natural Language Processing",
      "Data Wrangling",
    ],
  },

  objective:
    "8th-semester Integrated MSc Data Science student at Amrita Vishwa Vidyapeetham, Coimbatore, with a strong foundation in Python, SQL, statistics, machine learning, and data analysis. Completed the University of Michigan's Python for Everybody Specialization (5 Coursera courses) and built academic and hackathon projects spanning database systems, epidemic data analysis, and unified campus utility concepts. Seeking internship opportunities in Data Science, Data Analytics, or Machine Learning to deliver practical, data-driven impact.",

  languages: [
    { name: "English", level: "Proficient" },
    { name: "Tamil", level: "Native / Proficient" },
    { name: "Hindi", level: "Basic" },
  ],

  // Expanded skills aligned with degree coursework & industry data roles.
  // Honest proficiency tags: Core Focus | Intermediate | Familiar | Coursework | Learning
  skills: [
    // Programming
    { name: "Python", category: "Programming", level: "Core Focus", detail: "Scripting, data wrangling, OOP basics, web data & database access (5 Coursera courses)." },
    { name: "SQL", category: "Programming", level: "Intermediate", detail: "Relational querying, joins, filtering, aggregations, and schema basics." },
    { name: "JavaScript", category: "Programming", level: "Familiar", detail: "Client-side interactivity, DOM manipulation, and web development fundamentals." },
    { name: "R", category: "Programming", level: "Familiar", detail: "Statistical computing and exploratory coursework exposure." },
    { name: "Java", category: "Programming", level: "Familiar", detail: "Core object-oriented programming fundamentals." },

    // Data Science
    { name: "Pandas", category: "Data Science", level: "Intermediate", detail: "Tabular ingestion, transformations, grouping, merging, and profiling." },
    { name: "NumPy", category: "Data Science", level: "Intermediate", detail: "Vectorized numeric arrays, statistical summaries, and matrix operations." },
    { name: "SciPy", category: "Data Science", level: "Familiar", detail: "Statistical distributions, hypothesis testing basics, and scientific routines." },
    { name: "Statistics & Probability", category: "Data Science", level: "Intermediate", detail: "Descriptive metrics, probability distributions, correlation, and inference." },
    { name: "Exploratory Data Analysis", category: "Data Science", level: "Intermediate", detail: "Distribution checks, pattern discovery, and trend summarization." },
    { name: "Data Cleaning", category: "Data Science", level: "Intermediate", detail: "Missing-value handling, deduplication, formatting, and anomaly checks." },
    { name: "Feature Engineering", category: "Data Science", level: "Familiar", detail: "Encoding, scaling, and constructing predictive features for modeling." },

    // Machine Learning
    { name: "Scikit-learn", category: "Machine Learning", level: "Familiar", detail: "End-to-end preprocessing pipelines, baseline models, and metrics." },
    { name: "Regression & Classification", category: "Machine Learning", level: "Coursework", detail: "Linear/logistic regression, trees, ensembles, and supervised workflows." },
    { name: "Clustering", category: "Machine Learning", level: "Coursework", detail: "Unsupervised grouping concepts such as k-means and hierarchical methods." },
    { name: "Model Evaluation", category: "Machine Learning", level: "Coursework", detail: "Train/test splits, cross-validation, accuracy, precision/recall, RMSE, F1." },

    // Deep Learning & AI
    { name: "PyTorch", category: "Deep Learning & AI", level: "Learning", detail: "Foundational tensor workflows and neural network training concepts." },
    { name: "TensorFlow", category: "Deep Learning & AI", level: "Learning", detail: "Introductory exposure to deep learning graph/Keras pipelines." },
    { name: "Neural Networks", category: "Deep Learning & AI", level: "Coursework", detail: "Perceptrons, backpropagation, activation functions, and regularization." },
    { name: "NLP", category: "Deep Learning & AI", level: "Coursework", detail: "Tokenization, preprocessing, text representations, and sequence basics." },
    { name: "Transformers", category: "Deep Learning & AI", level: "Learning", detail: "Conceptual understanding of attention mechanisms and pretrained encoders." },
    { name: "Generative AI", category: "Deep Learning & AI", level: "Learning", detail: "Prompt design, AI-assisted prototyping, and responsible usage awareness." },

    // Data Visualization
    { name: "Microsoft Excel", category: "Data Visualization", level: "Intermediate", detail: "Formulas, pivot-ready tables, data organization, and quick summaries." },
    { name: "Matplotlib", category: "Data Visualization", level: "Familiar", detail: "Static analytical plots, histograms, scatter charts, and annotations." },
    { name: "Seaborn", category: "Data Visualization", level: "Familiar", detail: "Statistical visualizations including heatmaps and distribution plots." },
    { name: "Plotly", category: "Data Visualization", level: "Learning", detail: "Interactive browser-based charts and exploratory tooltips." },
    { name: "Power BI", category: "Data Visualization", level: "Learning", detail: "Target BI tool for business dashboards and KPI reporting." },
    { name: "Tableau", category: "Data Visualization", level: "Learning", detail: "Target visual analytics tool for interactive executive storytelling." },

    // Databases
    { name: "Database Management (DBMS)", category: "Databases", level: "Intermediate", detail: "Normalization, schema design, ER modeling, and relational integrity." },
    { name: "MySQL", category: "Databases", level: "Familiar", detail: "Relational table operations, queries, and academic project storage." },
    { name: "PostgreSQL", category: "Databases", level: "Familiar", detail: "Modern relational schemas, indexing concepts, and production app usage." },
    { name: "MongoDB", category: "Databases", level: "Learning", detail: "Document-oriented NoSQL data modeling fundamentals." },

    // Data Engineering
    { name: "ETL & Data Pipelines", category: "Data Engineering", level: "Learning", detail: "Extract-Transform-Load patterns and automated cleaning workflows." },
    { name: "Apache Spark", category: "Data Engineering", level: "Learning", detail: "Conceptual exposure to distributed dataframe processing." },
    { name: "Hadoop", category: "Data Engineering", level: "Learning", detail: "Introductory big-data ecosystem and batch storage concepts." },
    { name: "Data Warehousing", category: "Data Engineering", level: "Learning", detail: "Star/snowflake schema and analytical warehouse fundamentals." },

    // Tools & Development
    { name: "Git & GitHub", category: "Tools & Development", level: "Intermediate", detail: "Version control, branches, repositories, and collaborative workflows." },
    { name: "Jupyter Notebook", category: "Tools & Development", level: "Intermediate", detail: "Iterative EDA, visualizations, markdown notes, and experiments." },
    { name: "VS Code", category: "Tools & Development", level: "Intermediate", detail: "Primary code editor, extensions, terminal, and debugging." },
    { name: "REST APIs", category: "Tools & Development", level: "Familiar", detail: "Consuming and structuring JSON HTTP endpoints." },
    { name: "Linux", category: "Tools & Development", level: "Learning", detail: "Shell navigation, environment basics, and command-line tooling." },
    { name: "Docker", category: "Tools & Development", level: "Learning", detail: "Foundational containerization and reproducible environment concepts." },
    { name: "Data Structures & OS", category: "Tools & Development", level: "Coursework", detail: "Core CS foundations from the Integrated MSc curriculum." },
  ],

  projects: [
    {
      id: "smart-campus-hub",
      index: "01",
      title: "Smart Campus Hub",
      subtitle: "GENIS Hackathon · Unified Digital Campus Platform Concept",
      summary:
        "Addressed everyday campus friction where students walk to the canteen without knowing availability, wait in long cash queues, and lack a single place to discover campus stores or report lost items.",
      problem:
        "Students walk to the canteen without knowing what is available, queue for long, pay in cash, and have no single place to find campus stores or report lost items — lacking a real-time, unified digital system.",
      solution:
        "Scoped during the GENIS Hackathon (October 2026) to unify campus canteen visibility, digital ordering/payment convenience, campus store discovery, and lost-and-found reporting into one platform concept.",
      highlights: [
        "Unified problem framing across canteen availability, queue reduction & cashless convenience",
        "Single hub concept for discovering campus stores and reporting lost & found items",
        "Public GitHub repository logged under mukesh1726/Genesis_Project (source code not currently committed publicly; repo contains description & main placeholder)",
      ],
      technologies: ["Hackathon Concept", "System Design", "GitHub"],
      category: "GENIS Hackathon",
      githubUrl: "https://github.com/mukesh1726/Genesis_Project",
      demoUrl: "",
      diagram: "campus",
      repoNote: "Note: Public repo currently holds the problem statement and a placeholder file; exact implementation stack not claimed here until source code is pushed publicly.",
    },
    {
      id: "epidemic-data-analysis",
      index: "02",
      title: "Epidemic Data Management & Analysis System",
      subtitle: "Data Cleaning, Exploratory Analysis & Trend Visualization",
      summary:
        "Designed a system to manage and analyze epidemic-related datasets, performing data cleaning, analysis, and basic visualization to identify trends and patterns.",
      problem:
        "Raw epidemic datasets are often messy, voluminous, and difficult to interpret directly when tracking spread patterns over time.",
      solution:
        "Built an organized analytical workflow that cleans raw records, computes structured summaries, and renders clear visualizations to surface actionable patterns.",
      highlights: [
        "Structured ingestion and management of epidemic-related tabular datasets",
        "Data cleaning steps to handle inconsistencies prior to statistical exploration",
        "Trend and pattern exploration supporting clearer insight into epidemic spread",
        "Visual summaries translating numerical outputs into readable charts",
      ],
      technologies: ["Python", "Data Cleaning", "Data Analysis", "Data Visualization"],
      category: "Data Science & Analytics",
      githubUrl: "",
      demoUrl: "",
      diagram: "epidemic",
    },
    {
      id: "employee-management-system",
      index: "03",
      title: "Employee Management System",
      subtitle: "Structured Record Management & Database Operations",
      summary:
        "Developed an employee management system to manage employee records and related operations, implementing storing, retrieving, and updating workflows using programming and database concepts.",
      problem:
        "Manual spreadsheet-heavy record tracking makes searching, updating, and maintaining consistent employee records slow and error-prone.",
      solution:
        "Designed a structured record-management workflow supporting reliable creation, lookup, and modification of employee entries with clearer data organization and accessibility.",
      highlights: [
        "Store, retrieve, and update employee records cleanly through structured workflows",
        "Applies relational database concepts for organized, accessible record management",
        "Improves consistency compared to fragmented manual record handling",
        "Structured for extensibility with future role-based access or reporting views",
      ],
      technologies: ["Programming", "Database Concepts", "SQL"],
      category: "Database & Systems",
      githubUrl: "",
      demoUrl: "",
      diagram: "ems",
    },
  ],

  // Completed Specialization (Verified)
  specialization: {
    title: "Python for Everybody Specialization",
    issuer: "University of Michigan · Coursera",
    credentialId: "MY9GYIZ8TCCF",
    credentialUrl: "https://www.coursera.org/account/accomplishments/specialization/MY9GYIZ8TCCF",
    description: "5-course specialization covering Python fundamentals, data structures, web scraping/APIs, SQL databases, and data visualization capstone.",
  },

  // 5 Verified Completed Coursera Python Course Certificates
  certificates: [
    {
      slot: "01",
      title: "Programming for Everybody (Getting Started with Python)",
      issuer: "Coursera · Univ. of Michigan",
      credentialId: "VPVXYNQ6Q5CZ",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/VPVXYNQ6Q5CZ",
      status: "Verified Certificate",
    },
    {
      slot: "02",
      title: "Python Data Structures",
      issuer: "Coursera · Univ. of Michigan",
      credentialId: "GQ5H9R50MGMA",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/GQ5H9R50MGMA",
      status: "Verified Certificate",
    },
    {
      slot: "03",
      title: "Using Python to Access Web Data",
      issuer: "Coursera · Univ. of Michigan",
      credentialId: "OHTZ4H3LSXHR",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/OHTZ4H3LSXHR",
      status: "Verified Certificate",
    },
    {
      slot: "04",
      title: "Using Databases with Python",
      issuer: "Coursera · Univ. of Michigan",
      credentialId: "YWQHF78X7BX6",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/YWQHF78X7BX6",
      status: "Verified Certificate",
    },
    {
      slot: "05",
      title: "Capstone: Retrieving, Processing, and Visualizing Data with Python",
      issuer: "Coursera · Univ. of Michigan",
      credentialId: "9XYGZDTTEM5D",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/9XYGZDTTEM5D",
      status: "Verified Certificate",
    },
  ],

  // SEPARATE Roadmap Section — Target certifications ONLY (NOT completed/earned!)
  recommendedCertifications: [
    { title: "Google Data Analytics Professional Certificate", issuer: "Google / Coursera", track: "Analytics" },
    { title: "Google Advanced Data Analytics Professional Certificate", issuer: "Google / Coursera", track: "Data Science" },
    { title: "IBM Data Science Professional Certificate", issuer: "IBM / Coursera", track: "Data Science" },
    { title: "Microsoft Power BI Data Analyst (PL-300)", issuer: "Microsoft", track: "BI & Viz" },
    { title: "Microsoft Azure Data Fundamentals (DP-900)", issuer: "Microsoft", track: "Cloud Data" },
    { title: "AWS Certified Cloud Practitioner", issuer: "AWS", track: "Cloud" },
    { title: "AWS Certified Data Engineer – Associate", issuer: "AWS", track: "Data Eng" },
    { title: "Databricks Data Engineer Associate", issuer: "Databricks", track: "Data Eng" },
    { title: "Tableau Desktop Specialist", issuer: "Tableau", track: "BI & Viz" },
    { title: "Snowflake SnowPro Core", issuer: "Snowflake", track: "Data Warehouse" },
  ],

  // Accurate participation entries — zero invented prizes or rankings
  hackathons: [
    {
      id: "genis-hackathon",
      title: "GENIS Hackathon — Smart Campus Hub",
      role: "Participation",
      meta: "October 2026 · Public Repo: mukesh1726/Genesis_Project",
      year: "2026",
      description:
        "Participated in the GENIS Hackathon with the Smart Campus Hub project concept — uniting real-time canteen availability, cashless queue reduction, campus store discovery, and lost-item reporting into one digital platform.",
      tags: ["GENIS Hackathon", "Smart Campus Hub", "Problem Framing"],
      repoUrl: "https://github.com/mukesh1726/Genesis_Project",
    },
    {
      id: "anokha-2026-hacktide",
      title: "Hacktide",
      role: "Participation",
      meta: "24-Hour Hackathon · Physical Sciences Department · Anokha 2026",
      year: "2026",
      description:
        "Participated in Hacktide, a 24-hour hackathon organized by the Physical Sciences Department as part of Anokha 2026, applying collaborative problem-solving under time constraints.",
      tags: ["Hacktide", "24-Hour Hackathon", "Physical Sciences Dept", "Anokha 2026"],
    },
    {
      id: "24-hour-hackathon",
      title: "24-Hour Hackathon",
      role: "Participation",
      meta: "Intensive Rapid Prototyping Format · Anokha 2026",
      year: "2026",
      description:
        "Engaged in round-the-clock ideation, technical exploration, and rapid solution development alongside fellow students during the 24-hour sprint.",
      tags: ["Team Collaboration", "Rapid Prototyping"],
    },
    {
      id: "physical-sciences-hackathon",
      title: "Physical Sciences Department Hackathon",
      role: "Participation",
      meta: "Departmental Technical Event · Amrita Vishwa Vidyapeetham",
      year: "2026",
      description:
        "Contributed within the Physical Sciences Department technical hackathon track, practicing structured analytical thinking and presentation.",
      tags: ["Physical Sciences", "Department Event"],
    },
    {
      id: "anokha-2026",
      title: "Anokha 2026",
      role: "Participation",
      meta: "Annual Techfest · Amrita Vishwa Vidyapeetham, Coimbatore",
      year: "2026",
      description:
        "Represented participation in Anokha 2026 technical hackathon activities, gaining hands-on exposure to real-time engineering challenges.",
      tags: ["Anokha 2026", "Techfest"],
    },
  ],
};
