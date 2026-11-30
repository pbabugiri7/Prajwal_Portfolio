// ============================================================
// data.js — Central data store (edit values here)
// ============================================================

const DEFAULT_DATA = {
  profile: {
    name: "Prajwal Babu Giri",
    title: "Data Analyst",
    tagline: "Turning raw data into actionable insights",
    summary:
      "Data Analyst with a B.Sc. CSIT and almost 2 years of experience in reporting and analytics. Passionate about uncovering stories hidden in data and building dashboards that drive business decisions.",
    email: "pbabugiri@gmail.com",
    phone: "9816047587",
    location: "Kathmandu, Nepal",
    linkedin: "https://www.linkedin.com/in/prajwal-babu-giri-52b965274/",
    github: "https://github.com/pbabugiri7",
  },

  timeline: [
    { year: "2016", title: "SLC", detail: "GPA 3.25", icon: "🎓" },
    {
      year: "2016 – 2018",
      title: "+2 Science, Arniko",
      detail: "CGPA 2.91",
      icon: "📚",
    },
    {
      year: "2018 – 2023",
      title: "B.Sc. CSIT",
      detail: "Tribhuvan University — 63.86%",
      icon: "🎓",
    },
    {
      year: "Jun – Jul 2024",
      title: "Data Analysis Training",
      detail: "Code in Nepal",
      icon: "📊",
    },
    {
      year: "Jul – Oct 2024",
      title: "Data Analyst Intern",
      detail: "Code in Nepal",
      icon: "💼",
    },
    {
      year: "Jan 2025 – Present",
      title: "Data Analyst",
      detail: "BigyapanMedia",
      icon: "🚀",
    },
  ],

  skills: [
    { name: "Python", level: 85, category: "Programming" },
    { name: "Pandas", level: 90, category: "Libraries" },
    { name: "NumPy", level: 80, category: "Libraries" },
    { name: "Matplotlib", level: 80, category: "Libraries" },
    { name: "Seaborn", level: 75, category: "Libraries" },
    { name: "Microsoft Excel", level: 90, category: "Tools" },
    { name: "Google Analytics", level: 85, category: "Tools" },
    { name: "Data Cleaning", level: 88, category: "Analysis" },
    { name: "Data Visualization", level: 85, category: "Analysis" },
    { name: "Reporting & Dashboards", level: 82, category: "Analysis" },
  ],

  education: [
    {
      degree: "B.Sc. CSIT",
      institution: "Tribhuvan University",
      year: "2018 – 2023",
      grade: "63.86%",
      description:
        "Four-year bachelor's degree in Computer Science & Information Technology.",
    },
    {
      degree: "+2 Science",
      institution: "Arniko College",
      year: "2016 – 2018",
      grade: "CGPA 2.91",
      description: "Higher secondary education with a focus on Science.",
    },
    {
      degree: "SLC",
      institution: "Secondary School",
      year: "2016",
      grade: "GPA 3.25",
      description: "School Leaving Certificate examination.",
    },
  ],

  projects: [
    {
      title: "Python Data Visualization – Exploratory Data Analysis",
      description:
        "Developed a Python-based data visualization project to explore, analyze, and visually represent datasets using different graphical techniques. Practiced univariate and bivariate analysis to understand data distributions, categorical frequencies, relationships, and correlations.",
      tags: ["Python", "Numpy", "Pandas", "Matplotlib", "Seaborn"],
      githubLink: "",
      driveLink: "",
    },
    {
      title: "Salary Prediction Using Linear Regression",
      description:
        "Developed a machine learning model using Python to predict employee salaries based on years of professional experience. Performed data exploration, preprocessing, model training, testing and evaluation using Linear Regression."
      tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"],
      githubLink: "",
      driveLink: "",
    },
    {
      title: "Google Analytics Traffic Tracking",
      description:
        "Set up and monitored website traffic using Google Analytics for BigyapanMedia clients, tracking user behaviour, acquisition channels, and conversions.",
      tags: ["Google Analytics", "Reporting", "SEO"],
      githubLink: "",
      driveLink: "",
    },
    {
      title: "Client Campaign Reports",
      description:
        "Created comprehensive monthly campaign performance reports for BigyapanMedia clients, highlighting KPIs, ROI, and actionable recommendations.",
      tags: ["Excel", "Data Visualization", "Reporting"],
      githubLink: "",
      driveLink: "",
    },
  ],

  certifications: [
    {
      title: "Data Analysis Training",
      issuer: "Code in Nepal",
      year: "2024",
      image: "assets/c1.jpeg", // e.g. "assets/certificate.jpg" (leave empty to show placeholder)
      description:
        "Intensive training programme covering Python for data analysis, data wrangling, visualisation, and real-world projects.",
    },
    {
      title: "Introduction to PySpark for Beginners",
      issuer: "Simplilearn SkillUP",
      year: "2025",
      image: "assets/c2.jpeg", // e.g. "assets/certificate.jpg" (leave empty to show placeholder)
      description:
        "Online training on the basics of PySpark: Apache Spark with Python, working with DataFrames, and processing large datasets.",
    },
    {
      title: "Introduction to Artificial Intelligence",
      issuer: "Simplilearn SkillUP",
      year: "2026",
      image: "assets/c3.jpeg", // e.g. "assets/certificate.jpg" (leave empty to show placeholder)
      description:
        "Online training covering AI fundamentals: what AI is, its key concepts, common applications, and how it's used across industries.",
    },
  ],

  experience: [
    {
      role: "Data Analyst",
      company: "BigyapanMedia",
      period: "Jan 2025 – Present",
      description:
        "Manage Google Analytics traffic tracking for client websites. Produce campaign performance reports and monthly analytics summaries to guide marketing strategy.",
      highlights: [
        "Google Analytics setup & monitoring",
        "Client campaign performance reports",
        "Monthly analytics reporting",
      ],
    },
    {
      role: "Data Analyst Intern",
      company: "Code in Nepal",
      period: "Jul – Oct 2024",
      description:
        "Applied data analysis techniques on real datasets during internship. Performed data cleaning, exploratory analysis, and created visualisations.",
      highlights: [
        "Data cleaning & preprocessing",
        "Exploratory data analysis",
        "Data visualisation with Python",
      ],
    },
  ],
};

// ---- Data loader (admin panel removed: edit DEFAULT_DATA above) ----
function loadData() {
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}