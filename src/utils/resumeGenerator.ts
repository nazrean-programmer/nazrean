import { jsPDF } from 'jspdf';
import { personalInfo, educationList, internshipList, projectList, skillsList, certificationsList } from '../data/portfolioData';

export function generatePdfResume() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 18;

  // Header Background Accent Bar
  doc.setFillColor(30, 41, 59); // Slate-800
  doc.rect(0, 0, pageWidth, 32, 'F');

  // Name
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(personalInfo.name, 14, y);

  // Subtitle
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(199, 210, 254); // Indigo-200
  doc.text("MCA Student | Software Developer | Data & SQL Enthusiast", 14, y);

  // Contact Info row in header
  y += 5;
  doc.setFontSize(8.5);
  doc.setTextColor(226, 232, 240);
  doc.text(`Phone: +91 ${personalInfo.phone}  |  Email: ${personalInfo.email}  |  GitHub & LinkedIn: @nazrean2004`, 14, y);

  y = 38;

  const renderSectionHeader = (title: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59); // Slate-800
    doc.text(title.toUpperCase(), 14, y);
    
    // Draw underline
    doc.setDrawColor(99, 102, 241); // Indigo-500
    doc.setLineWidth(0.5);
    doc.line(14, y + 1.5, pageWidth - 14, y + 1.5);
    y += 6;
  };

  // 1. PROFESSIONAL SUMMARY
  renderSectionHeader("Professional Summary");
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  const summaryText = "Goal-oriented Master of Computer Applications (MCA) student at Holy Cross College with hands-on proficiency in Java, Python, MySQL, PL/SQL, and Power BI. Possesses proven capability in architecting departmental database solutions, conducting exploratory data analytics, and developing structured software applications. Quick learner equipped with certifications in Consumer Behavior (SWAYAM) and English Typewriting.";
  const splitSummary = doc.splitTextToSize(summaryText, pageWidth - 28);
  doc.text(splitSummary, 14, y);
  y += splitSummary.length * 4.2 + 2;

  // 2. EDUCATION
  renderSectionHeader("Education");
  educationList.forEach((edu) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(edu.degree, 14, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(edu.period, pageWidth - 14, y, { align: 'right' });

    y += 4;
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(51, 65, 85);
    doc.text(`${edu.institution} — ${edu.location} (${edu.status})`, 14, y);

    y += 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    edu.highlights.slice(0, 2).forEach((h) => {
      doc.text(`• ${h}`, 16, y);
      y += 3.8;
    });
    y += 1.5;
  });

  // 3. TECHNICAL SKILLS
  renderSectionHeader("Technical Skills");
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text("Programming:", 14, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text("Java, Python, C, C++", 44, y);
  y += 4;

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text("Databases & Querying:", 14, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text("MySQL, PL/SQL (Stored Procedures, Triggers, Normalization)", 54, y);
  y += 4;

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text("Data Analytics & BI:", 14, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text("Power BI (Dashboards, DAX), Exploratory Data Analysis, Excel", 49, y);
  y += 4;

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text("Tools & Concepts:", 14, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text("Git, VS Code, OOP, Relational Modeling, Sensor Telemetry", 44, y);
  y += 5.5;

  // 4. INTERNSHIPS & EXPERIENCE
  renderSectionHeader("Internships & Industry Experience");
  internshipList.forEach((intern) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`${intern.role} — ${intern.organization}`, 14, y);

    y += 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    intern.responsibilities.slice(0, 2).forEach((resp) => {
      const splitResp = doc.splitTextToSize(`• ${resp}`, pageWidth - 32);
      doc.text(splitResp, 16, y);
      y += splitResp.length * 3.8;
    });
    y += 1.5;
  });

  // 5. PROJECTS
  renderSectionHeader("Academic & Departmental Projects");
  projectList.forEach((proj) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`${proj.title} (${proj.type})`, 14, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(99, 102, 241);
    doc.text(`Tech Stack: ${proj.techStack.join(', ')}`, pageWidth - 14, y, { align: 'right' });

    y += 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    const projDesc = doc.splitTextToSize(`• Description: ${proj.description}`, pageWidth - 30);
    doc.text(projDesc, 16, y);
    y += projDesc.length * 3.8;

    const projFeat = doc.splitTextToSize(`• Key Deliverable: ${proj.keyFeatures[0]} | ${proj.keyFeatures[1]}`, pageWidth - 30);
    doc.text(projFeat, 16, y);
    y += projFeat.length * 3.8 + 1.5;
  });

  // 6. CERTIFICATIONS & ACHIEVEMENTS
  renderSectionHeader("Certifications & Achievements");
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  certificationsList.forEach((cert) => {
    doc.text(`• ${cert.title} — ${cert.issuer} (${cert.yearOrDate}) [${cert.category}]`, 16, y);
    y += 4;
  });

  // Save the PDF
  doc.save(`Nazrean_Jameela_ML_Resume.pdf`);
}

export function getMarkdownResume(): string {
  return `# NAZREAN JAMEELA M.L
**MCA Postgraduate | Software Developer & Data Analyst**
- **Mobile**: +91 ${personalInfo.phone}
- **Email**: ${personalInfo.email}
- **GitHub**: ${personalInfo.github}
- **LinkedIn**: ${personalInfo.linkedin}
- **Location**: ${personalInfo.location}

---

## PROFESSIONAL SUMMARY
Motivated Master of Computer Applications (MCA) scholar at Holy Cross College with hands-on proficiency in Java, Python, MySQL, PL/SQL, and Power BI data analytics. Experienced in developing relational database solutions and departmental software systems.

---

## EDUCATION
- **Master of Computer Applications (MCA)** (2025 – 2027) [In Progress]
  *Holy Cross College (Autonomous), Tiruchirappalli*
- **Bachelor of Computer Applications (BCA)** (2022 – 2025) [Completed]
  *Pope John Paul II College of Education / Arts & Science*

---

## TECHNICAL SKILLS
- **Programming Languages**: Java, Python, C, C++
- **Database Management**: MySQL, PL/SQL, Normalization, Stored Procedures, Triggers
- **Data Analytics & BI**: Power BI, Data Analysis, Exploratory Analysis, Excel
- **Core Concepts**: Data Structures, OOP, Relational Database Design, Responsive Web Design

---

## INTERNSHIPS & INDUSTRIAL EXPERIENCE
1. **T4TEQ Software Solutions** — Data Analytics & Python Intern
   - Built interactive dashboards in Power BI with KPI calculations.
   - Performed data wrangling and ETL routines using Python.
2. **HCC-IICT** — R&D Sensor Internship
   - Sensor testing, telemetry signal data acquisition, and embedded data logging.

---

## FEATURED PROJECTS
1. **Pet Adoption and Sales Management System (Main Project)**
   - *Tech*: Java, Python, MySQL, PL/SQL, HTML/CSS
   - Complete inventory, adopter vetting, vaccination logging, and sales ledger.
2. **Departmental Tea Shop Management System (Mini Project)**
   - *Tech*: C++, Java, MySQL, PL/SQL
   - Point-of-Sale (POS) order ticketing, inventory stock depletion tracking, and revenue reporting.

---

## CERTIFICATIONS & HONORS
- **Consumer Behavior** — SWAYAM / NPTEL (2026)
- **English Typewriting (Junior Grade)** — Holy Cross College
- **ADXPRESS - Adzap** — Bishop Heber College (19.01.2026)
- **Web Fest Winner / Participant** — Holy Cross College
`;
}
