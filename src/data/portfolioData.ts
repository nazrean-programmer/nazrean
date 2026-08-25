import { ContactInfo, EducationItem, InternshipItem, ProjectItem, CertificateItem, SkillItem } from '../types';

export const personalInfo: ContactInfo = {
  name: "NAZREAN JAMEELA M.L",
  title: "MCA Postgraduate | Software Developer & Data Analyst",
  phone: "7339310551",
  email: "nazrean2004@gmail.com",
  github: "https://github.com/nazrean2004", // based on nazrean2004@gmail.com username
  linkedin: "https://linkedin.com/in/nazrean-jameela-2004", // professional profile representation
  location: "Tamil Nadu, India",
  bio: "Motivated Master of Computer Applications (MCA) scholar at Holy Cross College with hands-on experience in Java, Python, SQL/PL-SQL database architecture, and Power BI data analytics. Passionate about engineering efficient software solutions, departmental management portals, and data-driven insights."
};

export const educationList: EducationItem[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    field: "Computer Science & Software Applications",
    institution: "Holy Cross College (Autonomous)",
    period: "2025 – 2027",
    status: "In Progress",
    location: "Tiruchirappalli, Tamil Nadu",
    highlights: [
      "Advanced coursework in Database Management, Object-Oriented Software Engineering, and Python.",
      "Active participant in collegiate tech symposiums and departmental software initiatives.",
      "Department representative and collegiate Web Fest participant."
    ]
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Applications & Programming Fundamentals",
    institution: "Pope John Paul II College of Education / Arts & Science",
    period: "2022 – 2025",
    status: "Completed",
    location: "Puducherry / Tamil Nadu",
    highlights: [
      "Strong foundational coursework across C, C++, Core Java, Relational Database Systems, and Web Technologies.",
      "Developed departmental Mini and Main Software Projects with robust SQL database backends.",
      "Awarded English Typewriting (Junior Grade) certification during academic tenure."
    ]
  }
];

export const internshipList: InternshipItem[] = [
  {
    id: "t4teq",
    role: "Data Analytics & Python Intern",
    organization: "T4TEQ Software Solutions",
    domain: ["Power BI", "Data Analysis", "Python", "Data Visualization"],
    period: "Internship Program",
    description: "Hands-on industrial internship focused on exploratory data analysis, dashboard creation in Microsoft Power BI, and automated data manipulation workflows using Python scripts.",
    responsibilities: [
      "Cleaned, transformed, and modeled raw datasets using Python (Pandas/NumPy) and structured ETL pipelines.",
      "Engineered interactive multi-page business intelligence dashboards in Power BI with KPI metric cards and visual drill-downs.",
      "Formulated SQL queries and aggregated reporting metrics to evaluate business performance trends."
    ],
    technologies: ["Power BI", "Python", "Data Analysis", "SQL", "ETL Processing", "Data Visualization"]
  },
  {
    id: "hcc-iict",
    role: "Research & Development Intern — Sensors",
    organization: "HCC - IICT (Indian Institute of Chemical Technology / Collaboration)",
    domain: ["Sensor Systems", "Hardware-Software Interfacing", "IoT & Data Acquisition"],
    period: "Technical Internship",
    description: "Specialized internship focusing on sensor technology, telemetry signal analysis, and embedded data capture workflows.",
    responsibilities: [
      "Assisted in testing, calibrating, and logging telemetry metrics from specialized sensor modules.",
      "Explored data extraction methodologies to interface sensor hardware outputs with computational software.",
      "Documented technical specifications, experimental findings, and sensor accuracy benchmarks."
    ],
    technologies: ["Sensor Systems", "IoT Concepts", "Hardware Interfacing", "Data Logging", "C / Python"]
  }
];

export const projectList: ProjectItem[] = [
  {
    id: "pet-adoption",
    title: "Pet Adoption and Sales Management System",
    type: "Main Project",
    scope: "Departmental Capstone & Commercial Application",
    description: "A comprehensive computerized platform engineered to streamline pet adoption workflows, kennel inventory, veterinary medical records, customer screening, and commercial pet transactions for pet shelters and departmental showcases.",
    objectives: [
      "Automate paper-based adoption registries and eliminate scheduling bottlenecks for prospective pet owners.",
      "Implement a structured relational database to securely track vaccination history, pet breeds, age, nutrition, and adoption approvals.",
      "Provide sales billing, receipt generation, and status query modules with role-based accessibility."
    ],
    keyFeatures: [
      "Pet Catalog & Filter Engine (Categorized by species, breed, age, vaccination status, and price/adoption fee)",
      "Adopter Application Processing (Online vetting form, background validation, and adoption agreement tracking)",
      "Veterinary & Vaccination Records (Date-stamped health checklists, scheduled booster reminders, and medical logs)",
      "Sales & Transaction Ledger (Itemized billing calculation, invoice printing, and cashier reconciliation)",
      "Admin & Staff Dashboard (Real-time count of available pets, pending adoptions, and monthly revenue summaries)"
    ],
    techStack: ["Java", "Python", "MySQL", "PL/SQL", "HTML5", "CSS3", "JavaScript"],
    databaseDesign: [
      "Pet_Details (PetID, Species, Breed, Age, Gender, VaccinationStatus, HealthRecord, Price, Status)",
      "Adoption_Requests (RequestID, ApplicantName, Contact, Address, PetID, ApprovalStatus, SubmissionDate)",
      "Sales_Transactions (InvoiceNo, PetID, BuyerID, SaleAmount, PaymentMode, TransactionDate)",
      "Medical_History (LogID, PetID, VetNotes, VaccineType, NextDueDate)"
    ],
    iconName: "HeartHandshake"
  },
  {
    id: "tea-shop",
    title: "Departmental Tea Shop & Canteen Management System",
    type: "Mini Project",
    scope: "Academic Mini Project for Department Operations",
    description: "A specialized Point-of-Sale (POS) and inventory monitoring system designed for collegiate departmental tea stalls and cafeteria kiosks to manage high-volume daily beverage orders and supplier logs.",
    objectives: [
      "Accelerate rapid beverage counter ticketing during peak inter-class break periods.",
      "Track raw material inventory (tea leaves, milk, sweeteners, snack inventory) to prevent stockouts.",
      "Generate end-of-day sales totals and departmental revenue summaries with automated balance calculations."
    ],
    keyFeatures: [
      "Quick Order Entry & Token Generation (Single-click menu selection with automatic bill calculation)",
      "Daily Inventory Tracker (Tracks ingredient consumption per cup served and triggers low-stock alerts)",
      "Department Staff Credit/Debit Ledger (Maintains faculty accounts and recurring settlement logs)",
      "Sales Reporting Module (Generates daily, weekly, and category-wise sales analytics)"
    ],
    techStack: ["C++", "Java", "MySQL", "PL/SQL", "GUI Forms"],
    databaseDesign: [
      "Menu_Items (ItemID, ItemName, Category, UnitPrice, CurrentAvailability)",
      "Daily_Orders (OrderID, ItemID, Quantity, TotalPrice, OrderTimestamp, CashierID)",
      "Inventory_Stock (IngredientID, IngredientName, QuantityAvailable, ReorderLevel, LastRestockedDate)",
      "Department_Accounts (AccountID, StaffName, Department, PendingBalance, LastPaymentDate)"
    ],
    iconName: "Coffee"
  }
];

export const skillsList: SkillItem[] = [
  {
    name: "Java",
    category: "Programming",
    level: 88,
    iconName: "FileCode",
    description: "Object-Oriented Programming (OOP), Collections, Exception Handling, GUI Applications & JDBC Database Connectivity."
  },
  {
    name: "Python",
    category: "Programming",
    level: 85,
    iconName: "Terminal",
    description: "Data manipulation, scripting, automation, Pandas/NumPy fundamentals, and backend logic development."
  },
  {
    name: "C & C++",
    category: "Programming",
    level: 82,
    iconName: "Cpu",
    description: "Core algorithms, data structures, pointer memory management, procedural and object-oriented paradigms."
  },
  {
    name: "MySQL",
    category: "Database",
    level: 90,
    iconName: "Database",
    description: "Relational schema modeling, multi-table joins, subqueries, normalization (1NF-3NF), indexing, and query optimization."
  },
  {
    name: "PL/SQL",
    category: "Database",
    level: 85,
    iconName: "Server",
    description: "Stored procedures, user-defined functions, database triggers, cursor loops, transaction controls, and exception handlers."
  },
  {
    name: "Power BI",
    category: "Data Analytics",
    level: 84,
    iconName: "BarChart3",
    description: "Interactive report design, DAX measures, data modeling, KPI tracking, and interactive visualizations."
  },
  {
    name: "Data Analysis",
    category: "Data Analytics",
    level: 82,
    iconName: "LineChart",
    description: "Exploratory Data Analysis (EDA), trend identification, statistical summarization, and data hygiene."
  },
  {
    name: "Web Technologies",
    category: "Core CS",
    level: 80,
    iconName: "Globe",
    description: "HTML5, CSS3, modern UI layout, JavaScript fundamentals, and responsive web interface design."
  }
];

export const certificationsList: CertificateItem[] = [
  {
    id: "swayam",
    title: "Consumer Behavior",
    issuer: "SWAYAM / NPTEL (Government of India)",
    yearOrDate: "2026",
    category: "Certification",
    badgeText: "Verified SWAYAM",
    description: "Comprehensive national certification in understanding consumer decision-making processes, market dynamics, behavioral modeling, and customer satisfaction metrics."
  },
  {
    id: "typewriting",
    title: "English Typewriting (Junior Grade)",
    issuer: "Holy Cross College / Department of Technical Education",
    yearOrDate: "Certified",
    category: "Skill Certification",
    badgeText: "Junior Grade Certified",
    description: "Formal certification testing speed, accuracy, formal manuscript layout, professional document formatting, and keyboard mastery."
  },
  {
    id: "adzap",
    title: "ADXPRESS — Adzap",
    issuer: "Bishop Heber College",
    yearOrDate: "19.01.2026",
    category: "Workshop",
    badgeText: "Inter-Collegiate",
    description: "Participated and showcased creative marketing acumen, impromptu presentation skills, product pitching, and team problem-solving."
  },
  {
    id: "webfest",
    title: "Web Fest Symposium",
    issuer: "Holy Cross College (Autonomous)",
    yearOrDate: "Collegiate Award",
    category: "Achievement",
    badgeText: "Tech Fest Winner / Participant",
    description: "Recognized in college-level web design, digital creativity, and technical symposium competitions representing the Computer Applications department."
  }
];
