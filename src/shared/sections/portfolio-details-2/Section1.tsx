import { Link, useParams } from "react-router-dom";

type ProjectDetail = {
  category: string;
  title: string;
  description: string;
  images: string[];
  techStack: string[];
  highlights: string[];
};

const PROJECTS: Record<string, ProjectDetail> = {
  "crm-lead-management": {
    category: "CRM & Sales Pipeline",
    title: "ClientHub CRM & Pipeline System",
    description:
      "A full-featured CRM web application for managing leads, deals, sales pipelines, follow-up tasks, and team revenue targets in real time.",
    images: ["/assets/imgs/projects/crm-dashboard.jpg", "/assets/imgs/projects/erp-dashboard.jpg"],
    techStack: ["Laravel", "MySQL", "REST APIs", "React", "TypeScript", "Role-Based Access"],
    highlights: [
      "Lead capture, qualification stages, and visual sales pipeline tracking.",
      "Deal value forecasting with monthly revenue vs. target analytics.",
      "Automated follow-up task reminders and team activity logs.",
      "Role-based permissions for sales reps, managers, and admins.",
      "Exportable performance reports and lead source breakdowns.",
    ],
  },
  "hrms-qr-attendance": {
    category: "Mobile App & HRMS",
    title: "HRMS & QR Attendance System",
    description:
      "Employees check in by scanning a QR code that refreshes every few minutes, so nobody can fake attendance. Flutter mobile app connected to a Laravel admin panel.",
    images: ["/assets/imgs/projects/hrms-app.jpg", "/assets/imgs/qunoot-hero-right.png"],
    techStack: ["Flutter", "Laravel", "MySQL", "REST APIs", "QR Auth", "Real-Time Sync"],
    highlights: [
      "Dynamic, time-expiring QR codes to prevent proxy or fake check-ins.",
      "Cross-platform Flutter mobile app synced with a Laravel admin dashboard.",
      "Live daily attendance overview, late arrivals, and punctuality tracking.",
      "Employee profiles, department records, and role-based access control.",
      "One-click attendance reports ready for monthly payroll processing.",
    ],
  },
  "erp-inventory-suite": {
    category: "ERP & Operations",
    title: "Sales, Inventory & Accounting Systems",
    description:
      "Worked as full-stack developer and project manager on Laravel systems for sales, accounting, and warehouse management, from understanding the business to going live.",
    images: ["/assets/imgs/projects/erp-dashboard.jpg", "/assets/imgs/qunoot-hero-right.png"],
    techStack: ["Laravel", "MySQL", "Multi-Branch", "Accounting", "Inventory", "REST APIs"],
    highlights: [
      "Unified sales orders, purchase orders, and invoicing in one connected system.",
      "Multi-branch inventory tracking with low-stock alerts and stock transfers.",
      "Automated customer/supplier ledgers, payables, and receivables.",
      "Approval workflows for purchases, expenses, and stock adjustments.",
      "Real-time revenue vs. expense dashboards for business owners.",
    ],
  },
  "hootspend-ai-tracker": {
    category: "AI & Web App",
    title: "Hootspend — AI Expense Tracker",
    description:
      "An AI-powered expense tracker with a friendly owl mascot, built using the Groq API for smart budget insights and spending analysis.",
    images: ["/assets/imgs/projects/hootspend-ai.jpg", "/assets/imgs/projects/crm-dashboard.jpg"],
    techStack: ["Groq AI API", "Laravel", "React", "TypeScript", "Charting", "REST APIs"],
    highlights: [
      "AI assistant powered by the Groq API for instant spending advice.",
      "Interactive weekly spending charts and category-wise budget progress.",
      "Real-time tracking of total spent, remaining budget, and monthly savings goals.",
      "Friendly owl mascot UI designed for a clean, engaging user experience.",
      "Built as a competition project showcasing fast AI integration.",
    ],
  },
};

export default function Section1() {
  const { slug } = useParams<{ slug: string }>();
  const project = (slug && PROJECTS[slug]) || PROJECTS["crm-lead-management"];

  return (
    <section className="pt-140 pb-100">
      <div className="container">
        <div className="mb-4">
          <Link to="/#projects" className="fz-font-md neutral-500 text-decoration-none">
            &larr; Back to Projects
          </Link>
        </div>

        <span className="d-inline-block text-uppercase fz-font-label fw-600 theme-primary mb-2">
          {project.category}
        </span>
        <h1 className="fw-800 mb-3">{project.title}</h1>
        <p className="fz-font-lg neutral-500 mb-5" style={{ maxWidth: "720px" }}>
          {project.description}
        </p>

        <div className="row g-4 mb-5">
          {project.images.map((src, idx) => (
            <div key={idx} className="col-md-6">
              <div className="rounded-4 overflow-hidden bg-neutral-50 p-2">
                <img
                  src={src}
                  alt={`${project.title} preview ${idx + 1}`}
                  className="w-100 rounded-3"
                  style={{ aspectRatio: "16 / 10", objectFit: "contain" }}
                />
              </div>
            </div>
          ))}
        </div>

        <style>{`
          @keyframes techMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .tech-marquee-track {
            display: flex;
            width: max-content;
            animation: techMarquee 18s linear infinite;
          }
          .tech-marquee-track:hover {
            animation-play-state: paused;
          }
        `}</style>
        <div className="bg-neutral-900 rounded-4 py-3 px-4 mb-4 overflow-hidden changeless">
          <div className="tech-marquee-track align-items-center gap-4 text-nowrap">
            {[...project.techStack, ...project.techStack, ...project.techStack, ...project.techStack].map((tech, idx) => (
              <span key={idx} className="fz-font-md fw-600 text-white opacity-75">
                {tech} &nbsp;&bull;
              </span>
            ))}
          </div>
        </div>

        <div className="bg-neutral-50 rounded-4 p-4 p-md-5">
          <h4 className="fw-700 mb-4">Key Highlights</h4>
          <ul className="ps-3 mb-0 d-flex flex-column gap-2 fz-font-md neutral-900">
            {project.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
