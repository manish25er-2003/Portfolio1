import { useEffect, useState } from "react";
const profileImage = "/images/update-image22.png";
const bsebLogo = "/images/bihar-school-examination-board.jpg";
const sriSukhmaniLogo = "/images/sri-sukhmani.png";
const cgcLandranLogo = "/images/cgc-landran.png";
const gymProjectImage = "/images/fz%20fintenss.png";
const roomSpotProjectImage = "/images/room-spot.png";

const portfolioNav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Tools", href: "#ai-tools" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const skillGroups = [
  {
    title: "CMS & Design",
    items: ["WordPress", "Shopify", "Elementor", "Framer"],
    icon: "🧩",
    color: "indigo",
  },
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
    icon: "💻",
    color: "cyan",
  },
  {
    title: "Backend",
    items: ["PHP", "Laravel", "REST APIs"],
    icon: "⚙️",
    color: "emerald",
  },
  {
    title: "Database",
    items: ["MySQL", "MongoDB", "Firebase"],
    icon: "🗄️",
    color: "purple",
  },
  {
    title: "Cloud & Deployment",
    items: ["Cloudflare", "Firebase Hosting", "GitHub", "DNS", "SSL/TLS"],
    icon: "☁️",
    color: "sky",
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code"],
    icon: "🛠️",
    color: "orange",
  },
];

const aiTools = [
  { name: "CodeX", icon: "🔵", color: "sky" },
  { name: "GitHub Copilot", icon: "⚫", color: "slate" },
  { name: "Cursor AI", icon: "🟣", color: "purple" },
  { name: "ChatGPT", icon: "🟢", color: "emerald" },
  { name: "Gemini", icon: "🔷", color: "indigo" },
  { name: "Claude", icon: "🟠", color: "orange" },
  { name: "Figma", icon: "🩷", color: "pink" },
  { name: "Notion", icon: "⚪", color: "slate" },
];

const projects = [
  {
    title: "CareerPilot AI",
    category: "AI Career Guidance Platform",
    description:
      "An AI-powered career guidance platform to manage skills, resumes, job applications, interview practice, and career progress.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "AI"],
    image: "/images/CareerPilot%20AI%20Project%20Showcase.png",
    liveUrl: "https://apps.manishpro.in",
    ctaLabel: "View Project",
  },
  {
    title: "FZ Gym Fitness",
    category: "Gym & Fitness Platform",
    description:
      "A modern fitness brand landing page and gym membership experience built to promote training programs, coaching, and healthy lifestyle goals.",
    technologies: ["React.js", "Responsive UI"],
    image: gymProjectImage,
    liveUrl: "https://fitflowfz.manish25er.workers.dev/",
    githubUrl: "https://github.com/manish25er-2003/Fitflowfz",
    detailsUrl: "/projects/fz-gym-fitness/",
  },
  {
    title: "Khatabook App",
    category: "Finance & Business Management",
    description:
      "A digital ledger application for managing transactions, account records, and balances.",
    technologies: ["Laravel", "PHP"],
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=900&q=80",
    liveUrl: "https://khatabook-app.manish25er.workers.dev/",
    githubUrl: "https://github.com/manish25er-2003/Khatabook-App",
    detailsUrl: "/projects/khatabook-app/",
  },
  {
    title: "RoomSpot",
    category: "Rental Property Platform",
    description:
      "A modern rental discovery platform for searching, comparing, and booking rooms and apartments with a premium property browsing experience.",
    technologies: ["React.js", "MongoDB", "REST API"],
    image: roomSpotProjectImage,
    liveUrl: "https://roomspot.manish25er.workers.dev/",
    githubUrl: "https://github.com/manish25er-2003/RoomSpot",
    detailsUrl: "/projects/roomspot/",
  },
];

const careerPilotShowcaseScreens = [
  {
    id: "mobile-dashboard",
    label: "Dashboard",
    kind: "image",
    src: "/images/iPhone-13-PRO-apps.manishpro.in%20(1).webp",
    description: "CareerPilot AI mobile dashboard",
  },
  {
    id: "mobile-resumes",
    label: "Resumes",
    kind: "image",
    src: "/images/iPhone-13-PRO-apps.manishpro.in%20(2).webp",
    description: "CareerPilot AI mobile resumes page",
  },
  {
    id: "mobile-resume-details",
    label: "Resume Details",
    kind: "image",
    src: "/images/iPhone-13-PRO-apps.manishpro.in%20(2).webp",
    description: "CareerPilot AI mobile resume details",
  },
  {
    id: "mobile-resume-builder",
    label: "Resume Builder",
    kind: "image",
    src: "/images/iPhone-13-PRO-apps.manishpro.in%20(4).webp",
    description: "CareerPilot AI mobile resume builder",
  },
];

const careerPilotLaptopScreens = [
  {
    id: "hero-dashboard",
    label: "Hero Dashboard",
    kind: "image",
    src: "/images/Career%20Copilot%20Hero%20Dashboard.png",
    alt: "Career Copilot hero page with its dashboard preview",
  },
  {
    id: "dashboard-showcase",
    label: "Dashboard Showcase",
    kind: "image",
    src: "/images/CareerPilot%20AI%20Dashboard%20Showcase.png",
    alt: "CareerPilot AI dashboard showcase",
  },
  {
    id: "register",
    label: "Register",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(2).webp",
    alt: "CareerPilot AI registration page on a MacBook",
  },
  {
    id: "login",
    label: "Login",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(3).webp",
    alt: "CareerPilot AI login page on a MacBook",
  },
  {
    id: "dashboard",
    label: "Dashboard",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(5).webp",
    alt: "CareerPilot AI user dashboard on a MacBook",
  },
  {
    id: "profile",
    label: "Profile",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(6).webp",
    alt: "CareerPilot AI profile page on a MacBook",
  },
  {
    id: "skills",
    label: "Skills",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(7).webp",
    alt: "CareerPilot AI skills page on a MacBook",
  },
  {
    id: "resume",
    label: "Resume Upload",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(8).webp",
    alt: "CareerPilot AI resume upload page on a MacBook",
  },
  {
    id: "applications",
    label: "Job Applications",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(9).webp",
    alt: "CareerPilot AI job applications page on a MacBook",
  },
  {
    id: "progress",
    label: "Progress Reports",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(12).webp",
    alt: "CareerPilot AI progress reports page on a MacBook",
  },
  {
    id: "settings",
    label: "Settings",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(13).webp",
    alt: "CareerPilot AI settings page on a MacBook",
  },
  {
    id: "dashboard-overview",
    label: "Dashboard Overview",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(14).webp",
    alt: "CareerPilot AI dashboard overview on a MacBook",
  },
  {
    id: "resume-builder",
    label: "Resume Builder",
    kind: "image",
    src: "/images/Macbook-Air-apps.manishpro.in%20(15).webp",
    alt: "CareerPilot AI resume builder on a MacBook",
  },
];

const experience = [
  {
    title: "Full-Stack Developer",
    company: "Binary Data",
    period: "December 2025 – Present",
    status: "Current",
    description:
      "Developing full-stack interfaces, APIs, and database features.",
    details: [
      "Building application features with PHP, Laravel, and JavaScript.",
      "Working with REST APIs and database-backed functionality.",
    ],
    logo: "BD",
    skills: ["PHP", "Laravel", "JavaScript", "REST API", "Git"],
  },
  {
    title: "Software Engineer Intern",
    company: "ThinkNext",
    period: "January 2025 – September 2025 · 9 months",
    status: "Intern",
    description:
      "Built web features with PHP, Laravel, MySQL, and JavaScript.",
    details: [
      "Contributed to web application features using PHP and Laravel.",
      "Worked with MySQL and JavaScript across the development stack.",
    ],
    logo: "TN",
    skills: ["PHP", "Laravel", "MySQL", "JavaScript", "HTML & CSS"],
  },
];

const education = [
  {
    title: "B.Tech in Computer Science Engineering",
    institution: "Chandigarh Group of Colleges",
    period: "2022 - 2025",
    detail: "Graduate",
  },
  {
    title: "Diploma in Computer Science Engineering",
    institution: "Sri Sukhmani Polytechnic College, Dera-Bassi",
    period: "2019 - 2022",
    detail: "Completed",
  },
];

const rotatingHeroPhrases = [
  "Full-Stack Developer & AI Solutions Engineer",
  "Building AI-powered web solutions",
];

function TypewriterText({ phrases, textStyle, cursorStyle }) {
  const [displayText, setDisplayText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const typeDelay = isDeleting ? 45 : 90;

    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        const nextText = currentPhrase.slice(0, displayText.length + 1);
        setDisplayText(nextText);

        if (nextText === currentPhrase) {
          window.setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        const nextText = currentPhrase.slice(0, displayText.length - 1);
        setDisplayText(nextText);

        if (nextText === "") {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, typeDelay);

    return () => window.clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex, phrases]);

  return (
    <span className="portfolio-typewriter-wrap">
      <span className="portfolio-typewriter-text" style={textStyle}>{displayText}</span>
      <span className="portfolio-typewriter-cursor" style={cursorStyle} aria-hidden="true" />
    </span>
  );
}

export default function PortfolioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [careerPilotScreenIndex, setCareerPilotScreenIndex] = useState(1);
  const [careerPilotSlideshowPaused, setCareerPilotSlideshowPaused] =
    useState(false);
  const [careerPilotLaptopScreenIndex, setCareerPilotLaptopScreenIndex] =
    useState(0);
  const [careerPilotLaptopSlideshowPaused, setCareerPilotLaptopSlideshowPaused] =
    useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [formMessageType, setFormMessageType] = useState("success");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const careerPilotScreens = [
    careerPilotShowcaseScreens[
      (careerPilotScreenIndex + careerPilotShowcaseScreens.length - 1) %
        careerPilotShowcaseScreens.length
    ],
    careerPilotShowcaseScreens[careerPilotScreenIndex],
    careerPilotShowcaseScreens[
      (careerPilotScreenIndex + 1) % careerPilotShowcaseScreens.length
    ],
  ];

  useEffect(() => {
    if (careerPilotSlideshowPaused) return undefined;

    const intervalId = window.setInterval(() => {
      setCareerPilotScreenIndex(
        (index) => (index + 1) % careerPilotShowcaseScreens.length,
      );
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [careerPilotSlideshowPaused]);

  useEffect(() => {
    if (careerPilotLaptopSlideshowPaused) return undefined;

    const intervalId = window.setInterval(() => {
      setCareerPilotLaptopScreenIndex(
        (index) => (index + 1) % careerPilotLaptopScreens.length,
      );
    }, 8000);

    return () => window.clearInterval(intervalId);
  }, [careerPilotLaptopSlideshowPaused]);

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.scrollY + 140;
      let current = "Home";

      portfolioNav.forEach((item) => {
        const section = document.querySelector(item.href);
        if (section && section.offsetTop <= marker) {
          current = item.label;
        }
      });

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setFormMessage("");

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);
      const submission = Object.fromEntries(formData.entries());
      submission._url = window.location.href;
      submission._subject = `Portfolio message from ${submission.name || "a visitor"}`;
      submission._replyto = submission.email;
      const response = await fetch("https://formsubmit.co/ajax/manish25er@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(submission),
      });
      const result = await response.json();
      const activationRequired = /needs activation|activate form/i.test(result.message || "");

      if (response.ok && activationRequired) {
        setFormMessageType("pending");
        setFormMessage(result.message);
        form.reset();
        return;
      }

      if (!response.ok || (result.success !== true && result.success !== "true")) {
        throw new Error(result.message || "The message could not be sent.");
      }

      setFormMessageType("success");
      setFormMessage("Message received. If this is the first submission, confirm FormSubmit’s activation email to enable delivery.");
      form.reset();
    } catch (error) {
      setFormMessageType("error");
      setFormMessage(error.message || "Could not send your message. Please email manish25er@gmail.com.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        background: "#0B0F19",
        color: "#E2E8F0",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          position: "fixed",
          top: "-10%",
          left: "-10%",
          width: "500px",
          height: "500px",
          background: "rgba(99, 102, 241, 0.2)",
          borderRadius: "50%",
          filter: "blur(120px)",
          pointerEvents: "none",
          zIndex: 0,
          animation: "pulse 8s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: "-10%",
          right: "-10%",
          width: "600px",
          height: "600px",
          background: "rgba(6, 182, 212, 0.1)",
          borderRadius: "50%",
          filter: "blur(120px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <style>{`
        .glass-panel {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .glass-card {
          background: rgba(15, 23, 42, 0.72);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(96, 165, 250, 0.22);
          box-shadow: 0 8px 30px rgba(37, 99, 235, 0.10);
          transition: all 0.3s ease;
        }
        
        .glass-card:hover {
          background: rgba(15, 23, 42, 0.8);
          border-color: rgba(96, 165, 250, 0.36);
          transform: translateY(-3px);
          box-shadow: 0 12px 35px rgba(37, 99, 235, 0.18);
        }

        .portfolio-desktop-nav {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
        }

        .portfolio-desktop-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          height: 40px;
          padding: 0 12px;
          border-radius: 12px;
          font-size: 13px;
          font-weight: 600;
          color: #cbd5e1;
          text-decoration: none;
          transition: color 0.2s ease, background 0.2s ease;
        }

        .portfolio-desktop-nav-link:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.055);
        }

        .portfolio-desktop-nav-link.active {
          color: #f8fafc;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.16), rgba(6, 182, 212, 0.1));
          box-shadow: inset 0 0 0 1px rgba(148, 163, 184, 0.12);
        }

        .portfolio-desktop-nav-link.active::after {
          content: "";
          position: absolute;
          left: 50%;
          bottom: 5px;
          width: 14px;
          height: 2px;
          border-radius: 999px;
          background: linear-gradient(90deg, #6366f1, #06b6d4);
          transform: translateX(-50%);
        }

        .portfolio-header-shell {
          position: relative;
          height: 64px;
          padding: 0 12px 0 14px;
          border-radius: 999px;
          border: 1px solid rgba(148, 163, 184, 0.12);
          background: rgba(11, 15, 25, 0.82);
          box-shadow: 0 14px 36px rgba(2, 6, 23, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.025);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .portfolio-mobile-header-actions {
          display: none;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-left: auto;
          flex-shrink: 0;
        }

        .portfolio-resume-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 40px;
          padding: 0 15px;
          border: 1px solid rgba(99, 102, 241, 0.42);
          border-radius: 999px;
          background: rgba(99, 102, 241, 0.12);
          color: #e2e8f0;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          white-space: nowrap;
          transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }

        .portfolio-resume-button:hover {
          background: rgba(99, 102, 241, 0.22);
          border-color: rgba(6, 182, 212, 0.5);
          transform: translateY(-1px);
        }

        .portfolio-desktop-resume {
          position: relative;
          z-index: 2;
        }

        .portfolio-mobile-hire-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.55rem 0.7rem;
          border-radius: 999px;
          background: linear-gradient(135deg, #6366f1, #06b6d4);
          color: #fff;
          text-decoration: none;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          box-shadow: 0 8px 20px rgba(99, 102, 241, 0.28);
        }

        .portfolio-mobile-menu-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(148, 163, 184, 0.28);
          background: rgba(15, 23, 42, 0.45);
          color: #e2e8f0;
          cursor: pointer;
          font-size: 17px;
          transition: all 0.2s ease;
        }

        .portfolio-mobile-menu-toggle:hover {
          border-color: rgba(96, 165, 250, 0.4);
          background: rgba(30, 41, 59, 0.7);
          color: #7dd3fc;
        }

        .portfolio-mobile-menu-panel {
          max-height: 0;
          margin-top: 0 !important;
          padding: 0 10px !important;
          overflow: hidden;
          opacity: 0;
          transform: translateY(-6px);
          visibility: hidden;
          transition:
            max-height 260ms ease,
            margin-top 260ms ease,
            padding 260ms ease,
            opacity 180ms ease,
            transform 180ms ease,
            visibility 0s linear 260ms;
        }

        .portfolio-mobile-menu-panel.is-open {
          max-height: min(80vh, 680px);
          margin-top: 8px !important;
          padding: 10px !important;
          overflow-y: auto;
          opacity: 1;
          transform: translateY(0);
          visibility: visible;
          transition:
            max-height 260ms ease,
            margin-top 260ms ease,
            padding 260ms ease,
            opacity 180ms ease,
            transform 180ms ease,
            visibility 0s;
        }

        .portfolio-mobile-nav {
          display: none;
          flex-direction: column;
          gap: 8px;
          padding-top: 12px;
          border-top: 1px solid rgba(148, 163, 184, 0.18);
        }

        .portfolio-mobile-nav-link {
          display: block;
          padding: 10px 12px;
          border-radius: 10px;
          background: rgba(15, 23, 42, 0.5);
          color: rgba(226, 232, 240, 0.9);
          text-decoration: none;
          font-size: 0.92rem;
          font-weight: 600;
        }

        .portfolio-mobile-nav-link:hover {
          background: rgba(30, 41, 59, 0.8);
          color: #ffffff;
        }

        .portfolio-mobile-nav-link.active {
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.16), rgba(6, 182, 212, 0.1));
          color: #ffffff;
          box-shadow: inset 0 0 0 1px rgba(148, 163, 184, 0.12);
        }

        .portfolio-mobile-menu-extras {
          display: grid;
          gap: 8px;
          margin-top: 10px;
          padding-top: 12px;
          border-top: 1px solid rgba(148, 163, 184, 0.18);
        }

        .portfolio-mobile-menu-contact {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 14px;
        }

        .portfolio-mobile-menu-contact a {
          color: #cbd5e1;
          font-size: 13px;
          text-decoration: none;
          overflow-wrap: anywhere;
        }

        .portfolio-mobile-menu-contact a:hover {
          color: #7dd3fc;
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio-mobile-menu-panel,
          .portfolio-mobile-menu-panel.is-open {
            transition: none;
          }
        }

        .careerpilot-showcase-section {
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          background:
            radial-gradient(ellipse at 75% 48%, rgba(99, 102, 241, 0.11), transparent 36%),
            linear-gradient(180deg, #0b0f19, #0d1321);
        }

        .careerpilot-video-showcase-section {
          position: relative;
          overflow: hidden;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          background:
            radial-gradient(ellipse at 82% 0%, rgba(6, 182, 212, 0.1), transparent 38%),
            linear-gradient(180deg, #0d1321, #0b0f19);
        }

        .careerpilot-video-showcase-shell {
          position: relative;
          z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
          padding: 64px 24px 76px;
        }

        .careerpilot-video-showcase-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 24px;
        }

        .careerpilot-video-showcase-copy {
          min-width: 0;
        }

        .careerpilot-video-showcase-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 11px;
          border: 1px solid rgba(99, 102, 241, 0.3);
          border-radius: 999px;
          background: rgba(99, 102, 241, 0.1);
          color: #c7d2fe;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .careerpilot-video-showcase-badge::before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #06b6d4);
          box-shadow: 0 0 12px rgba(99, 102, 241, 0.55);
        }

        .careerpilot-video-showcase-title {
          margin: 12px 0 8px;
          color: #f8fafc;
          font-size: clamp(1.8rem, 3vw, 2.5rem);
          font-weight: 800;
          letter-spacing: -0.05em;
          line-height: 1.08;
        }

        .careerpilot-video-showcase-description {
          max-width: 850px;
          margin: 0;
          color: #cbd5e1;
          font-size: 15px;
          line-height: 1.65;
        }

        .careerpilot-video-showcase-techs {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 14px;
        }

        .careerpilot-video-showcase-tech {
          padding: 5px 9px;
          border: 1px solid rgba(148, 163, 184, 0.17);
          border-radius: 999px;
          background: rgba(15, 23, 42, 0.72);
          color: #dbeafe;
          font-size: 11px;
          font-weight: 600;
        }

        .careerpilot-video-showcase-actions {
          flex: 0 0 auto;
          padding-bottom: 2px;
        }

        .careerpilot-video-showcase-link {
          display: inline-flex;
          min-height: 44px;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 0 17px;
          border: 1px solid rgba(125, 211, 252, 0.32);
          border-radius: 12px;
          background: linear-gradient(120deg, #4f46e5, #0891b2);
          box-shadow: 0 10px 24px rgba(79, 70, 229, 0.22);
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .careerpilot-video-showcase-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(79, 70, 229, 0.3);
        }

        .careerpilot-video-frame {
          aspect-ratio: 2.1;
          overflow: hidden;
          padding: 7px;
          border: 1px solid rgba(148, 163, 184, 0.23);
          border-radius: 20px;
          background: linear-gradient(145deg, rgba(51, 65, 85, 0.72), rgba(15, 23, 42, 0.92));
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.42), 0 10px 30px rgba(37, 99, 235, 0.1);
        }

        .careerpilot-video {
          display: block;
          width: 100%;
          height: 100%;
          border-radius: 13px;
          background: #05070d;
          object-fit: cover;
          object-position: center top;
        }

        .careerpilot-laptop-section {
          overflow: hidden;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          background:
            radial-gradient(ellipse at 50% 35%, rgba(99, 102, 241, 0.12), transparent 48%),
            linear-gradient(180deg, #0b0f19, #0d1321);
        }

        .careerpilot-laptop-shell {
          max-width: 1360px;
          margin: 0 auto;
          padding: 48px 28px 54px;
        }

        .careerpilot-laptop-heading {
          max-width: 820px;
          margin: 0 auto 28px;
          text-align: center;
        }

        .careerpilot-laptop-heading h2 {
          margin: 12px 0 8px;
          color: #f8fafc;
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          letter-spacing: -0.05em;
        }

        .careerpilot-laptop-heading p {
          margin: 0;
          color: #cbd5e1;
          font-size: 14px;
        }

        .careerpilot-laptop-frame {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          filter: drop-shadow(0 24px 30px rgba(0, 0, 0, 0.4));
        }

        .careerpilot-laptop-display {
          padding: 11px 11px 13px;
          border: 1px solid rgba(203, 213, 225, 0.56);
          border-radius: 20px 20px 10px 10px;
          background: linear-gradient(145deg, #b8c2d0, #354052 14%, #111827 22%, #080b12 82%, #64748b);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 16px 38px rgba(0, 0, 0, 0.42);
        }

        .careerpilot-laptop-screen {
          position: relative;
          overflow: hidden;
          width: 100%;
          aspect-ratio: 16 / 10;
          border: 1px solid rgba(148, 163, 184, 0.18);
          border-radius: 10px 10px 4px 4px;
          background: #fff;
        }

        .careerpilot-laptop-screen iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
          background: #fff;
          animation: careerpilot-laptop-screen-enter 0.42s ease both;
        }

        .careerpilot-laptop-screen img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          background: #fff;
          animation: careerpilot-laptop-screen-enter 0.42s ease both;
        }

        .careerpilot-laptop-hinge {
          width: 96%;
          height: 5px;
          margin: 0 auto;
          border-radius: 0 0 4px 4px;
          background: linear-gradient(180deg, #1f2937, #64748b 54%, #334155);
        }

        .careerpilot-laptop-base {
          position: relative;
          height: clamp(26px, 2.8vw, 36px);
          margin: 0 -2.6%;
          border: 1px solid rgba(203, 213, 225, 0.38);
          border-top: 1px solid rgba(226, 232, 240, 0.7);
          border-radius: 2px 2px 15px 15px;
          background: linear-gradient(180deg, #aeb8c6 0%, #687486 15%, #d2d7df 29%, #768294 60%, #394456 88%, #252d3b 100%);
          clip-path: polygon(0 0, 100% 0, 94% 76%, 89% 93%, 11% 93%, 6% 76%);
        }

        .careerpilot-laptop-base::after {
          position: absolute;
          top: 47%;
          left: 50%;
          width: 24%;
          height: 40%;
          border: 1px solid rgba(30, 41, 59, 0.22);
          border-radius: 2px 2px 7px 7px;
          background: rgba(71, 85, 105, 0.35);
          content: "";
          transform: translateX(-50%);
        }

        .careerpilot-laptop-controls,
        .careerpilot-laptop-indicators {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .careerpilot-laptop-controls {
          gap: 12px;
          margin-top: 18px;
        }

        .careerpilot-laptop-control {
          display: inline-flex;
          width: 38px;
          height: 38px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(148, 163, 184, 0.22);
          border-radius: 50%;
          background: rgba(15, 23, 42, 0.82);
          color: #e2e8f0;
          cursor: pointer;
        }

        .careerpilot-laptop-current {
          min-width: 150px;
          color: #cbd5e1;
          font-size: 13px;
          font-weight: 600;
          text-align: center;
        }

        .careerpilot-laptop-indicators {
          gap: 8px;
          margin-top: 12px;
        }

        .careerpilot-laptop-indicator {
          width: 8px;
          height: 8px;
          padding: 0;
          border: 0;
          border-radius: 999px;
          background: rgba(148, 163, 184, 0.38);
          cursor: pointer;
        }

        .careerpilot-laptop-indicator.active {
          width: 24px;
          background: linear-gradient(90deg, #6366f1, #06b6d4);
        }

        @keyframes careerpilot-laptop-screen-enter {
          from { opacity: 0.55; }
          to { opacity: 1; }
        }

        .careerpilot-showcase-layout {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
          align-items: center;
          gap: 42px;
          max-width: 1280px;
          margin: 0 auto;
          padding: 88px 24px;
        }

        .careerpilot-showcase-copy {
          min-width: 0;
        }

        .careerpilot-showcase-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border: 1px solid rgba(99, 102, 241, 0.3);
          border-radius: 999px;
          background: rgba(99, 102, 241, 0.1);
          color: #c7d2fe;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .careerpilot-showcase-badge::before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #06b6d4);
          box-shadow: 0 0 12px rgba(99, 102, 241, 0.55);
        }

        .careerpilot-showcase-title {
          margin: 20px 0 14px;
          color: #f8fafc;
          font-size: clamp(2.3rem, 4vw, 3.5rem);
          font-weight: 800;
          letter-spacing: -0.055em;
          line-height: 1.04;
        }

        .careerpilot-showcase-description {
          max-width: 470px;
          margin: 0;
          color: #cbd5e1;
          font-size: 16px;
          line-height: 1.75;
        }

        .careerpilot-showcase-techs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 22px;
        }

        .careerpilot-showcase-tech {
          padding: 7px 10px;
          border: 1px solid rgba(148, 163, 184, 0.17);
          border-radius: 999px;
          background: rgba(15, 23, 42, 0.72);
          color: #dbeafe;
          font-size: 12px;
          font-weight: 600;
        }

        .careerpilot-showcase-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 26px;
        }

        .careerpilot-showcase-live-link {
          display: inline-flex;
          min-height: 46px;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 0 18px;
          border: 1px solid rgba(125, 211, 252, 0.32);
          border-radius: 12px;
          background: linear-gradient(120deg, #4f46e5, #0891b2);
          box-shadow: 0 10px 24px rgba(79, 70, 229, 0.22);
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .careerpilot-showcase-live-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(79, 70, 229, 0.3);
        }

        .careerpilot-showcase-note {
          margin: 18px 0 0;
          color: #94a3b8;
          font-size: 12px;
          line-height: 1.55;
        }

        .careerpilot-device-stage {
          position: relative;
          width: 100%;
          max-width: 700px;
          height: 515px;
          margin: 0 auto;
          perspective: 1200px;
        }

        .careerpilot-device {
          position: absolute;
          box-sizing: border-box;
          overflow: hidden;
          border: 1px solid rgba(203, 213, 225, 0.48);
          border-radius: 36px;
          background: linear-gradient(145deg, #293244, #080b12 34%, #171e2b);
          padding: 7px;
          box-shadow: 0 26px 56px rgba(0, 0, 0, 0.46), 0 7px 20px rgba(2, 6, 23, 0.36);
          transform-style: preserve-3d;
        }

        .careerpilot-device-screen {
          position: absolute;
          inset: 7px;
          overflow: hidden;
          border-radius: 29px;
          background: #fff;
        }

        .careerpilot-device-screen img,
        .careerpilot-device-screen iframe {
          display: block;
          width: 100%;
          height: 100%;
          border: 0;
        }

        .careerpilot-device-screen img {
          object-fit: cover;
          object-position: center;
        }

        .careerpilot-device-screen iframe {
          background: #fff;
        }

        .careerpilot-device-notch {
          position: absolute;
          z-index: 2;
          top: 11px;
          left: 50%;
          width: 64px;
          height: 14px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 999px;
          background: #090b12;
          transform: translateX(-50%);
          pointer-events: none;
        }

        .careerpilot-device-label {
          position: absolute;
          z-index: 4;
          top: 20px;
          left: 50%;
          max-width: calc(100% - 32px);
          overflow: hidden;
          padding: 6px 10px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(11, 15, 25, 0.78);
          color: #e2e8f0;
          font-size: 10px;
          font-weight: 700;
          text-overflow: ellipsis;
          white-space: nowrap;
          transform: translateX(-50%);
          backdrop-filter: blur(8px);
          pointer-events: none;
        }

        .careerpilot-device-screen-content {
          width: 100%;
          height: 100%;
          animation: careerpilot-screen-enter 0.38s ease both;
        }

        .careerpilot-device-center {
          z-index: 3;
          top: 12px;
          left: 50%;
          width: 226px;
          height: 480px;
          transform: translateX(-50%);
        }

        .careerpilot-device-left {
          z-index: 1;
          top: 58px;
          left: calc(50% - 188px);
          width: 194px;
          height: 410px;
          transform: rotate(-8deg);
        }

        .careerpilot-device-right {
          z-index: 2;
          top: 58px;
          left: calc(50% + 10px);
          width: 194px;
          height: 410px;
          transform: rotate(8deg);
        }

        .careerpilot-showcase-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          margin-top: 8px;
        }

        .careerpilot-showcase-control {
          display: inline-flex;
          width: 40px;
          height: 40px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(148, 163, 184, 0.22);
          border-radius: 50%;
          background: rgba(15, 23, 42, 0.82);
          color: #e2e8f0;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }

        .careerpilot-showcase-control:hover {
          transform: translateY(-1px);
          border-color: rgba(99, 102, 241, 0.55);
          background: rgba(99, 102, 241, 0.18);
        }

        .careerpilot-showcase-indicators {
          display: flex;
          max-width: 100%;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          margin: 14px auto 0;
          padding: 0 16px;
        }

        .careerpilot-showcase-indicator {
          width: 8px;
          height: 8px;
          flex: 0 0 8px;
          padding: 0;
          border: 0;
          border-radius: 999px;
          background: rgba(148, 163, 184, 0.4);
          cursor: pointer;
          transition: width 0.25s ease, flex-basis 0.25s ease, background 0.25s ease;
        }

        .careerpilot-showcase-indicator:hover {
          background: rgba(203, 213, 225, 0.8);
        }

        .careerpilot-showcase-indicator.active {
          width: 22px;
          flex-basis: 22px;
          background: linear-gradient(90deg, #6366f1, #06b6d4);
        }

        .careerpilot-showcase-counter {
          min-width: 145px;
          color: #cbd5e1;
          font-size: 12px;
          font-weight: 600;
          text-align: center;
        }

        @keyframes careerpilot-screen-enter {
          from { opacity: 0.72; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .text-gradient {
          background: linear-gradient(135deg, #6366F1 0%, #3B82F6 50%, #06B6D4 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-layout {
          display: grid;
          grid-template-columns: 1.3fr 0.92fr;
          gap: 42px;
          align-items: stretch;
        }

        .my-approach-grid {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 22px;
          margin-top: 30px;
          position: relative;
        }

        .my-approach-connector {
          position: absolute;
          left: 12%;
          right: 12%;
          top: 70px;
          height: 1px;
          border-top: 1px dashed rgba(125, 211, 252, 0.5);
          pointer-events: none;
        }

        .my-approach-item {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .my-approach-icon-wrap {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, rgba(59,130,246,0.32), rgba(15,23,42,0.96) 62%);
          border: 1px solid rgba(148, 163, 184, 0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 0 0 1px rgba(96,165,250,0.08), 0 18px 30px rgba(15, 23, 42, 0.6);
          position: relative;
        }

        .my-approach-number-badge {
          position: absolute;
          top: -2px;
          left: 50%;
          transform: translateX(-50%);
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(13,18,34,0.96), rgba(30,41,59,0.92));
          border: 1px solid rgba(148,163,184,0.2);
          box-shadow: 0 8px 16px rgba(15,23,42,0.35);
          color: #e2e8f0;
          font-size: 18px;
          font-weight: 700;
        }

        .my-approach-icon {
          font-size: 38px;
          color: #8ed8ff;
          opacity: 0.95;
          filter: drop-shadow(0 0 16px rgba(96,165,250,0.3));
        }

        .my-approach-title {
          font-size: clamp(1.3rem, 1.8vw, 1.8rem);
          font-weight: 800;
          color: white;
          margin: 18px 0 0;
          letter-spacing: -0.04em;
        }

        .my-approach-text {
          color: #d7e0ee;
          font-size: 0.96rem;
          line-height: 1.5;
          margin: 10px 0 0;
          max-width: 200px;
          text-align: center;
        }

        .education-section {
          position: relative;
          padding-top: 96px;
          padding-bottom: 96px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          background: rgba(7, 12, 20, 0.96);
          overflow: hidden;
        }

        .education-shell {
          position: relative;
          z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .education-header {
          text-align: center;
          margin-bottom: 28px;
        }

        .portfolio-section-title {
          font-size: calc(var(--type-section-heading) + 2px) !important;
          font-weight: 700 !important;
          letter-spacing: var(--letter-heading) !important;
          color: #dbeafe !important;
          line-height: var(--line-heading) !important;
          margin: 0 0 18px !important;
        }

        .portfolio-section-title span { color: inherit !important; }

        .portfolio-page-heading {
          font-size: clamp(2.75rem, 5.8vw, 4.2rem) !important;
          font-weight: 700 !important;
          line-height: var(--line-heading) !important;
          letter-spacing: var(--letter-heading) !important;
          color: #dbeafe !important;
        }

        .portfolio-greeting, .portfolio-typewriter-shell {
          font-size: var(--type-subheading) !important;
          font-weight: 600 !important;
          line-height: 1.45 !important;
          letter-spacing: 0 !important;
        }

        .portfolio-typewriter-shell {
          font-size: clamp(1.6rem, 3.5vw, 2.2rem) !important;
        }

        h4, h5 { font-size: var(--type-card-heading) !important; font-weight: 800 !important; line-height: var(--line-heading) !important; }
        p { font-size: var(--type-body) !important; font-weight: 400 !important; line-height: var(--line-body) !important; }
        button, label { font-size: var(--type-label) !important; font-weight: 600 !important; }
        input, textarea, select { font-size: var(--type-label) !important; font-weight: 400 !important; }
        .portfolio-desktop-nav a, .portfolio-mobile-nav-link { font-size: var(--type-label); font-weight: 600; }
        .experience-section-subtitle, .education-subtitle { font-size: var(--type-body) !important; line-height: var(--line-body) !important; }
        .education-overview-header h4 { font-size: var(--type-card-heading) !important; }
        .education-card-title { font-size: var(--type-card-heading) !important; font-weight: 800 !important; line-height: var(--line-heading) !important; }
        .education-card-subtitle, .experience-company { font-size: var(--type-organization) !important; font-weight: 600 !important; line-height: 1.45 !important; }
        .experience-role { font-size: var(--type-subheading) !important; font-weight: 600 !important; line-height: 1.45 !important; }
        .education-card-body, .experience-description { font-size: var(--type-body) !important; font-weight: 400 !important; line-height: var(--line-body) !important; }
        .education-card-badge, .experience-period { font-size: var(--type-metadata) !important; font-weight: 500 !important; }
        .education-timeline-date { font-size: 11px !important; font-weight: 600 !important; }
        .education-tag, .education-card-focus, .education-metric-label, .education-metric-sub { font-size: var(--type-helper) !important; font-weight: 400 !important; }
        .education-card-focus { font-size: var(--type-label) !important; font-weight: 600 !important; }
        .education-badge, .experience-status { font-size: var(--type-label) !important; font-weight: 600 !important; }
        .experience-status { font-size: var(--type-metadata) !important; font-weight: 500 !important; }
        .experience-skill { font-size: var(--type-helper) !important; font-weight: 400 !important; }
        .education-metric-value { font-size: var(--type-subheading) !important; font-weight: 700 !important; line-height: 1.3 !important; }

        .education-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 9999px;
          border: 1px solid rgba(96, 165, 250, 0.6);
          background: rgba(15, 23, 42, 0.7);
          color: #dbeafe;
          margin-bottom: 16px;
          font-size: 14px;
          font-weight: 700;
        }

        .education-title {
          font-size: clamp(2rem, 3.2vw, 2.65rem);
          font-weight: 750;
          letter-spacing: -0.045em;
          color: #dbeafe;
          margin: 0;
          line-height: 1.12;
        }

        .education-title span {
          color: #60a5fa;
        }

        .education-subtitle {
          max-width: 760px;
          margin: 18px auto 0;
          color: #cbd5e1;
          font-size: 18px;
          line-height: 1.5;
          font-weight: 400;
        }

        .education-layout {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 26px;
          align-items: start;
          max-width: 1200px;
          margin: 0 auto;
        }

        .education-overview-card {
          background: #111c2d;
          border: 1px solid rgba(96, 165, 250, 0.22);
          border-radius: 18px;
          box-shadow: 0 8px 30px rgba(37, 99, 235, 0.10);
          padding: 22px 20px 18px;
          margin-bottom: 18px;
          transition: all 0.3s ease;
        }

        .education-overview-card:hover,
        .education-quote-card:hover,
        .education-metric-box:hover,
        .education-card:hover,
        .experience-highlight-panel:hover,
        .experience-timeline-card:hover {
          transform: translateY(-3px);
          border-color: rgba(96, 165, 250, 0.36);
          box-shadow: 0 12px 35px rgba(37, 99, 235, 0.18);
        }

        .education-overview-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 18px;
        }

        .education-overview-icon {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(59,130,246,0.18), rgba(14,116,144,0.18));
          border: 1px solid rgba(125, 211, 252, 0.5);
          color: #7dd3fc;
          font-size: 18px;
        }

        .education-overview-header h4 {
          font-size: clamp(1.8rem, 2.3vw, 2.8rem);
          font-weight: 800;
          color: white;
          letter-spacing: -0.04em;
          margin: 0;
        }

        .education-overview-copy {
          color: #dbeafe;
          font-size: 16px;
          line-height: 1.7;
          margin: 0;
          max-width: 520px;
        }

        .education-grid-metrics {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          margin-top: 18px;
        }

        .education-metric-box {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid rgba(96, 165, 250, 0.18);
          border-radius: 14px;
          padding: 14px 12px;
          background: #142238;
          min-height: 88px;
          transition: all 0.3s ease;
          box-shadow: 0 8px 24px rgba(37, 99, 235, 0.08);
        }

        .education-metric-icon {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 16px;
          flex-shrink: 0;
        }

        .education-metric-value {
          font-size: 22px;
          font-weight: 800;
          color: white;
          line-height: 1;
        }

        .education-metric-label {
          font-size: 11px;
          color: #cbd5e1;
          margin-top: 2px;
          line-height: 1.3;
        }

        .education-metric-sub {
          font-size: 11px;
          color: #dbeafe;
          line-height: 1.45;
          margin-top: 4px;
        }

        .education-quote-card {
          background: #111c2d;
          border: 1px solid rgba(96, 165, 250, 0.22);
          border-radius: 18px;
          padding: 18px 18px 14px;
          font-size: 18px;
          line-height: 1.5;
          color: #dbeafe;
          font-weight: 500;
          font-style: italic;
          box-shadow: 0 8px 30px rgba(37, 99, 235, 0.10);
          transition: all 0.3s ease;
        }

        .education-timeline {
          position: relative;
          padding-left: 60px;
          margin-top: 6px;
        }

        .education-timeline-line {
          position: absolute;
          left: 48px;
          top: 8px;
          bottom: 8px;
          width: 2px;
          background: linear-gradient(180deg, rgba(96,165,250,0.7), rgba(96,165,250,0.25), rgba(34,211,238,0.65));
          border-radius: 999px;
        }

        .education-timeline-item {
          position: relative;
          display: grid;
          grid-template-columns: 94px minmax(0, 1fr);
          gap: 16px;
          align-items: center;
          margin-bottom: 24px;
        }

        .education-timeline-item:last-child { margin-bottom: 0; }

        .education-timeline-dot {
          position: absolute;
          left: -18px;
          top: 50%;
          width: 9px;
          height: 9px;
          transform: translateY(-50%);
          border-radius: 50%;
          border: 2px solid rgba(11, 15, 25, 0.9);
          box-shadow: 0 0 0 6px rgba(96,165,250,0.12);
        }

        .education-timeline-date {
          display: inline-flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          min-width: 0;
          width: max-content;
          padding: 7px 9px;
          border-radius: 14px;
          border: 1px solid rgba(148, 163, 184, 0.18);
          font-size: 12px;
          font-weight: 800;
          line-height: 1.2;
          text-align: center;
          white-space: nowrap;
          letter-spacing: 0.02em;
          transform: translateY(2px);
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.26);
        }

        .education-card {
          background: #111c2d;
          border: 1px solid rgba(96, 165, 250, 0.22);
          border-radius: 18px;
          box-shadow: 0 8px 30px rgba(37, 99, 235, 0.10);
          padding: 18px 18px 16px;
          min-height: 170px;
          transition: all 0.3s ease;
        }

        .education-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 12px;
        }

        .education-card-head {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .education-card-icon {
          width: 48px;
          height: 48px;
          padding: 3px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 18px;
          border: 1px solid rgba(148,163,184,0.12);
          flex-shrink: 0;
        }

        .education-card-icon img {
          width: 100%;
          height: 100%;
          border-radius: 10px;
          object-fit: contain;
        }

        .education-card-title {
          font-size: var(--type-card-heading);
          font-weight: 700;
          color: white;
          line-height: 1.2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .education-card-subtitle {
          font-size: var(--type-organization);
          font-weight: 700;
          color: #cbd5e1;
          margin-top: 4px;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .education-card-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 6px 10px;
          border-radius: 8px;
          font-size: var(--type-metadata);
          font-weight: 500;
          white-space: nowrap;
        }

        .education-card-body {
          color: #dbeafe;
          font-size: var(--type-body);
          line-height: var(--line-body);
          margin: 0 0 12px;
        }

        .education-card-focus {
          font-size: 12px;
          color: #e2e8f0;
          font-weight: 700;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .education-tag-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .education-tag {
          display: inline-flex;
          align-items: center;
          padding: 5px 9px;
          border-radius: 8px;
          background: rgba(148,163,184,0.08);
          border: 1px solid rgba(148,163,184,0.12);
          color: #dbeafe;
          font-size: var(--type-helper);
          font-weight: 600;
        }

        .experience-grid {
          display: grid;
          grid-template-columns: minmax(210px, 0.55fr) minmax(0, 1.45fr);
          gap: 24px;
          max-width: 1100px;
          margin: 0 auto;
          align-items: stretch;
        }

        .experience-highlight-panel,
        .experience-timeline-card {
          border: 1px solid rgba(125, 150, 190, 0.14);
          border-radius: 14px;
          background: linear-gradient(145deg, rgba(17, 26, 42, 0.96), rgba(13, 20, 33, 0.96));
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.18);
          transition: border-color 180ms ease, transform 180ms ease, box-shadow 180ms ease;
        }

        .experience-highlight-panel {
          display: flex;
          flex-direction: column;
          padding: 12px 14px;
        }

        .experience-highlight-heading {
          margin: 0;
          color: #8d9bb0;
          font-size: 8px !important;
          font-weight: 700 !important;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .experience-highlight-list {
          display: grid;
          gap: 5px;
          margin-top: 9px;
        }

        .experience-highlight-tech-box {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          min-width: 0;
          margin-top: 12px;
          padding: 10px;
          border: 1px solid rgba(148, 163, 184, 0.14);
          border-radius: 12px;
          background: rgba(15, 23, 42, 0.35);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        }

        .experience-highlight-tech-box span {
          padding: 3px 6px;
          border: 1px solid rgba(148, 163, 184, 0.12);
          border-radius: 999px;
          background: rgba(148, 163, 184, 0.07);
          color: #9eabc0;
          font-size: 10px;
          line-height: 1.3;
          white-space: nowrap;
        }

        .experience-highlight-item {
          display: grid;
          gap: 2px;
          padding-bottom: 4px;
          border-bottom: 1px solid rgba(148, 163, 184, 0.12);
        }

        .experience-highlight-item:last-child {
          padding-bottom: 0;
          border-bottom: 0;
        }

        .experience-highlight-value {
          color: #f1f5f9;
          font-size: 11px;
          font-weight: 700;
          line-height: 1.2;
        }

        .experience-highlight-label {
          color: #8d9bb0;
          font-size: 8px;
          line-height: 1.2;
        }

        .experience-highlight-quote {
          margin: auto 0 0;
          padding: 8px 0 0 7px;
          border-left: 2px solid #6366f1;
          color: #aab6c9;
          font-size: 8px !important;
          font-style: italic;
          line-height: 1.35 !important;
        }

        .experience-timeline-shell {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding-left: 22px;
        }

        .experience-timeline-line {
          position: absolute;
          top: 16px;
          bottom: 16px;
          left: 4px;
          width: 2px;
          border-radius: 99px;
          background: linear-gradient(180deg, #34d399, #6366f1 52%, #fb7185);
        }

        .experience-timeline-item {
          position: relative;
          min-width: 0;
        }

        .experience-timeline-dot {
          position: absolute;
          z-index: 1;
          top: 17px;
          left: -21px;
          width: 9px;
          height: 9px;
          border: 2px solid #0b0f19;
          border-radius: 50%;
        }

        .experience-timeline-card {
          min-height: 0;
          padding: 18px 20px;
        }

        .experience-card-head,
        .experience-card-main {
          display: flex;
          align-items: center;
        }

        .experience-card-head {
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 12px;
        }

        .experience-card-main {
          min-width: 0;
          gap: 12px;
        }

        .experience-company-mark {
          display: grid;
          width: 36px;
          height: 36px;
          flex: 0 0 36px;
          place-items: center;
          border-radius: 8px;
          color: #fff;
          font-size: 12px;
          font-weight: 800;
        }

        .experience-card-title-group {
          min-width: 0;
        }

        .experience-timeline-card .experience-company {
          color: #aab6c9;
          font-size: 9px !important;
          font-weight: 500 !important;
          line-height: 1.3 !important;
        }

        .experience-timeline-card .experience-role {
          margin-top: 1px;
          color: #f1f5f9;
          font-size: 11px !important;
          font-weight: 650 !important;
          line-height: 1.3 !important;
        }

        .experience-timeline-card .experience-period {
          margin-top: 2px;
          color: #8492a8;
          font-size: 8px !important;
          font-weight: 400 !important;
          line-height: 1.3;
        }

        .experience-timeline-card .experience-status {
          flex: 0 0 auto;
          padding: 4px 8px;
          border-radius: 999px;
          font-size: 9px !important;
          font-weight: 600 !important;
          line-height: 1.3;
        }

        .experience-timeline-card .experience-description {
          position: relative;
          margin: 0 0 8px;
          padding-left: 9px;
          color: #c3ccda;
          font-size: 8px !important;
          line-height: 1.3 !important;
        }

        .experience-timeline-card .experience-description::before {
          position: absolute;
          left: 0;
          color: #8795aa;
          content: "•";
        }

        .experience-detail-list {
          display: grid;
          gap: 5px;
          margin: 0 0 12px;
          padding: 0;
          list-style: none;
        }

        .experience-detail-list li {
          position: relative;
          padding-left: 9px;
          color: #c3ccda;
          font-size: 8px;
          line-height: 1.4;
        }

        .experience-detail-list li::before {
          position: absolute;
          left: 0;
          color: #8795aa;
          content: "•";
        }

        .experience-card-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
        }

        .experience-timeline-card .experience-skill {
          padding: 2px 6px;
          border: 1px solid rgba(148, 163, 184, 0.12);
          border-radius: 999px;
          background: rgba(148, 163, 184, 0.07);
          color: #9eabc0;
          font-size: 8px !important;
          font-weight: 500 !important;
          line-height: 1.3;
        }

        .experience-section-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 4px;
          padding: 3px 8px;
          border: 1px solid rgba(96, 165, 250, 0.22);
          border-radius: 999px;
          background: rgba(59, 130, 246, 0.1);
          color: #a9c8ff;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .experience-section-intro {
          margin-bottom: 10px;
          text-align: center;
        }

        .experience-heading {
          margin: 0;
          color: #f8fafc;
          font-size: clamp(24px, 3vw, 32px) !important;
          font-weight: 700 !important;
          letter-spacing: -0.035em !important;
          line-height: 1.2 !important;
        }

        #experience .portfolio-section-title.experience-heading {
          margin: 0 !important;
          font-size: clamp(18px, 3.8vw, 30px) !important;
        }

        #education .portfolio-section-title.experience-heading {
          margin: 0 !important;
          font-size: clamp(18px, 3.8vw, 30px) !important;
        }

        #experience .experience-highlight-quote {
          font-size: 8px !important;
          line-height: 1.3 !important;
        }

        #education .experience-highlight-quote {
          font-size: 8px !important;
          line-height: 1.3 !important;
        }

        #experience .experience-section-subtitle {
          max-width: 600px;
          margin: 5px auto 0;
          color: #929eb1;
          font-size: 10px !important;
          line-height: 1.4 !important;
        }

        #education .experience-section-subtitle {
          max-width: 600px;
          margin: 5px auto 0;
          color: #929eb1;
          font-size: 10px !important;
          line-height: 1.4 !important;
        }

        #experience .experience-grid {
          grid-template-columns: minmax(145px, 0.48fr) minmax(0, 1.52fr);
          gap: 16px;
        }

        #education {
          scroll-margin-top: 84px;
        }

        #education .experience-grid {
          grid-template-columns: minmax(145px, 0.48fr) minmax(0, 1.52fr);
          gap: 16px;
        }

        #experience .experience-timeline-shell {
          padding-left: 22px;
        }

        #education .experience-timeline-shell {
          padding-left: 22px;
        }

        #experience .experience-timeline-line {
          left: 4px;
        }

        #education .experience-timeline-line {
          left: 4px;
        }

        #experience .experience-timeline-item {
          display: block;
          margin: 0 !important;
        }

        #education .experience-timeline-item {
          display: block;
          margin: 0 !important;
        }

        #experience .experience-timeline-dot {
          left: -21px;
        }

        #education .experience-timeline-dot {
          left: -21px;
        }

        #experience .experience-timeline-icon {
          display: none;
        }

        .education-company-mark {
          overflow: hidden;
          padding: 3px;
          border: 1px solid rgba(148, 163, 184, 0.14);
        }

        .education-company-mark img {
          width: 100%;
          height: 100%;
          border-radius: 6px;
          object-fit: contain;
        }

        @media (max-width: 480px) {
          #experience .portfolio-section-title.experience-heading,
          #education .portfolio-section-title.experience-heading {
            font-size: 26px !important;
          }

          #experience .experience-grid {
            grid-template-columns: minmax(0, 1fr);
          }

          #education .experience-grid {
            grid-template-columns: minmax(0, 1fr);
          }

          #experience .experience-highlight-panel {
            padding: 16px;
          }

          #experience .experience-timeline-card .experience-description {
            font-size: 10px !important;
          }

          #experience .experience-timeline-card .experience-role {
            font-size: 12px !important;
          }

          #experience .experience-timeline-card .experience-skill {
            font-size: 9px !important;
          }

          #experience .experience-highlight-value {
            font-size: 14px;
          }

          #experience .experience-timeline-shell {
            padding-left: 20px;
          }

          #experience .experience-timeline-line {
            left: 3px;
          }

          #experience .experience-timeline-dot {
            left: -19px;
          }

          #experience .experience-timeline-card,
          #education .experience-timeline-card {
            padding: 16px;
          }
        }

        .experience-timeline-card,
        .education-card,
        .education-overview-card,
        .education-quote-card,
        .education-metric-box {
          color: #cbd5e1;
        }

        .education-overview-header h4,
        .education-metric-value,
        .education-card-title { color: #dbeafe; }
        .education-overview-copy,
        .education-card-body,
        .education-tag { color: #cbd5e1; }
        .education-card-subtitle,
        .education-metric-label,
        .education-metric-sub { color: #9fb1c8; }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        
        @keyframes typewriter {
          0%, 5% { width: 0; }
          10%, 90% { width: 100%; }
          95%, 100% { width: 0; }
        }
        
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        .hero-text {
          display: inline-block;
          height: 1.2em;
          overflow: hidden;
          border-right: 2px solid #06b6d4;
          animation: blink 0.7s infinite;
        }
        
        input, textarea {
          transition: all 0.3s ease;
        }
        
        input:focus, textarea:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(99, 102, 241, 0.5);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        @media (min-width: 768px) {
          .portfolio-mobile-header-actions,
          .portfolio-mobile-menu-toggle,
          .portfolio-mobile-nav {
            display: none !important;
          }
        }

        @media (min-width: 981px) and (max-width: 1120px) {
          .portfolio-desktop-nav {
            display: none !important;
          }

          .portfolio-mobile-header-actions,
          .portfolio-mobile-menu-toggle {
            display: flex !important;
          }

          .portfolio-desktop-resume {
            display: none !important;
          }
        }

        @media (max-width: 980px) {
          .careerpilot-showcase-layout {
            grid-template-columns: minmax(0, 1fr);
            gap: 28px;
          }

          .careerpilot-showcase-copy {
            max-width: 680px;
            margin: 0 auto;
          }

          .careerpilot-device-stage {
            max-width: 680px;
          }

          .about-layout {
            grid-template-columns: 1fr;
          }

          .my-approach-grid {
            flex-direction: column;
            align-items: center;
            gap: 28px;
          }

          .my-approach-connector {
            display: none;
          }

          .my-approach-item {
            width: 100%;
            max-width: 360px;
          }

          .experience-grid {
            grid-template-columns: 1fr;
          }

          .education-layout {
            grid-template-columns: 1fr;
          }

          .experience-timeline-shell {
            padding-left: 64px;
          }

          .experience-timeline-line {
            display: block;
          }

          .experience-timeline-item {
            grid-template-columns: 52px minmax(0, 1fr);
            gap: 12px;
          }

          .education-timeline-item {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .education-timeline-date {
            min-width: 0;
            width: max-content;
            justify-self: start;
          }
        }

        .hero-profile-stats { display: contents; }

        .hero-graphic-backdrop {
          position: absolute;
          z-index: 0;
          inset: -12% -10% -10% -18%;
          overflow: hidden;
          pointer-events: none;
          border-radius: 36px;
          background:
            radial-gradient(ellipse at 82% 24%, rgba(0, 177, 255, .11), transparent 38%),
            radial-gradient(ellipse at 22% 84%, rgba(0, 206, 232, .08), transparent 42%);
        }

        .hero-graphic-orbit {
          position: absolute;
          width: 72%;
          aspect-ratio: 1;
          right: -6%;
          top: 13%;
          border: 1px solid rgba(22, 194, 255, .38);
          border-radius: 50%;
          box-shadow: 0 0 30px rgba(0, 178, 255, .045), inset 0 0 35px rgba(0, 178, 255, .025);
          animation: hero-orbit-turn 34s linear infinite;
        }

        .hero-graphic-orbit::after {
          content: "";
          position: absolute;
          inset: -9%;
          border: 1px dashed rgba(51, 159, 226, .28);
          border-radius: 50%;
        }

        .hero-graphic-panel {
          position: absolute;
          width: 54%;
          height: 43%;
          border: 1px solid rgba(177, 228, 255, .34);
          border-radius: 34px;
          background: linear-gradient(135deg, rgba(164, 213, 240, .1), rgba(14, 78, 120, .05) 55%, rgba(0, 188, 236, .07));
          box-shadow: inset 0 0 24px rgba(203, 238, 255, .05), 0 0 24px rgba(0, 191, 255, .06);
          backdrop-filter: blur(4px);
        }

        .hero-graphic-panel-back {
          top: 4%;
          right: -4%;
          transform: rotate(-5deg);
          animation: hero-panel-float-back 7s ease-in-out infinite;
        }
        .hero-graphic-panel-front {
          top: 34%;
          right: 2%;
          transform: rotate(5deg);
          animation: hero-panel-float-front 8s ease-in-out infinite;
        }

        .hero-graphic-grid {
          position: absolute;
          inset: 0;
          opacity: .12;
          background-image: linear-gradient(rgba(77, 172, 220, .25) 1px, transparent 1px), linear-gradient(90deg, rgba(77, 172, 220, .25) 1px, transparent 1px);
          background-size: 100% 25%, 25% 100%;
          mask-image: linear-gradient(90deg, transparent, #000 65%);
        }

        .hero-graphic-dot {
          position: absolute;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #52dfff;
          box-shadow: 0 0 12px #22c9ff;
          animation: hero-dot-pulse 3s ease-in-out infinite;
        }

        @keyframes hero-orbit-turn {
          to { rotate: 360deg; }
        }

        @keyframes hero-panel-float-back {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -9px; }
        }

        @keyframes hero-panel-float-front {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 8px; }
        }

        @keyframes hero-dot-pulse {
          0%, 100% { opacity: .55; scale: .85; }
          50% { opacity: 1; scale: 1.2; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-graphic-orbit,
          .hero-graphic-panel-back,
          .hero-graphic-panel-front,
          .hero-graphic-dot {
            animation: none !important;
          }
        }

        .hero-profile-card { position: relative; z-index: 1; }

        .about-highlight-cards {
          display: grid;
          grid-template-columns: 1.25fr 1fr 1fr;
          gap: 18px;
          margin-top: 38px;
        }

        .about-highlight-card { min-width: 0; }

        .contact-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
          align-items: start;
          gap: 48px;
        }

        .contact-form-card {
          padding: 30px;
          border: 1px solid rgba(148, 163, 184, .17);
          border-radius: 18px;
          background: linear-gradient(145deg, rgba(17, 28, 45, .92), rgba(10, 17, 29, .94));
          box-shadow: 0 18px 50px rgba(0, 0, 0, .18);
        }

        .contact-form-fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px 14px;
        }

        .contact-field { min-width: 0; }
        .contact-field-message { grid-column: 1 / -1; }

        .contact-field-label {
          display: block;
          margin-bottom: 7px;
          color: #d5dfeb;
          font-size: 13px;
          font-weight: 650;
          letter-spacing: .01em;
        }

        .contact-field-input {
          width: 100%;
          box-sizing: border-box;
          padding: 13px 14px;
          border: 1px solid #29384b;
          border-radius: 9px;
          background: rgba(5, 12, 22, .72);
          color: #f1f5f9;
          font-size: 14px;
          transition: border-color .2s ease, background .2s ease, box-shadow .2s ease;
        }

        .contact-field-input::placeholder { color: #718096; }
        .contact-field-input:focus {
          border-color: #38bdf8 !important;
          background: #0b1726 !important;
          box-shadow: 0 0 0 3px rgba(56, 189, 248, .12) !important;
        }

        .contact-submit {
          align-self: flex-start;
          min-height: 46px;
          padding: 0 20px;
          border: 1px solid rgba(125, 211, 252, .38);
          border-radius: 9px;
          background: #0e7490;
          color: #f0f9ff;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: .01em;
          cursor: pointer;
          transition: background .2s ease, transform .2s ease;
        }

        .contact-submit:hover { background: #0891b2; transform: translateY(-1px); }

        @media (max-width: 767px) {
          .careerpilot-showcase-layout {
            gap: 22px;
            padding: 72px 18px;
          }

          .careerpilot-laptop-shell {
            padding: 42px 12px 48px;
          }

          .careerpilot-laptop-display {
            padding: 7px 7px 9px;
            border-radius: 13px 13px 7px 7px;
          }

          .careerpilot-laptop-screen {
            border-radius: 7px 7px 3px 3px;
          }

          .careerpilot-laptop-hinge {
            height: 4px;
          }

          .careerpilot-laptop-base {
            height: 14px;
            margin: 0 -2%;
          }

          .careerpilot-laptop-base::after {
            top: 2px;
            height: 5px;
          }

          .careerpilot-laptop-controls {
            gap: 8px;
            margin-top: 14px;
          }

          .careerpilot-laptop-control {
            width: 34px;
            height: 34px;
          }

          .careerpilot-laptop-current {
            min-width: 118px;
            font-size: 12px;
          }

          .careerpilot-video-showcase-shell {
            padding: 54px 16px 60px;
          }

          .careerpilot-video-showcase-header {
            align-items: flex-start;
            flex-direction: column;
            gap: 16px;
            margin-bottom: 20px;
          }

          .careerpilot-video-showcase-copy {
            text-align: center;
          }

          .careerpilot-video-showcase-title {
            font-size: clamp(1.8rem, 9vw, 2.5rem);
          }

          .careerpilot-video-showcase-description {
            font-size: 14px;
          }

          .careerpilot-video-showcase-techs,
          .careerpilot-video-showcase-actions {
            justify-content: center;
          }

          .careerpilot-video-showcase-actions {
            align-self: center;
          }

          .careerpilot-video-frame {
            padding: 4px;
            border-radius: 15px;
          }

          .careerpilot-video {
            border-radius: 10px;
          }

          .careerpilot-showcase-copy {
            text-align: center;
          }

          .careerpilot-showcase-title {
            font-size: clamp(2.2rem, 11vw, 3rem);
          }

          .careerpilot-showcase-description {
            margin: 0 auto;
            font-size: 15px;
          }

          .careerpilot-showcase-techs,
          .careerpilot-showcase-actions {
            justify-content: center;
          }

          .careerpilot-device-stage {
            height: clamp(460px, 128vw, 520px);
          }

          .careerpilot-device-left,
          .careerpilot-device-right {
            display: none;
          }

          .careerpilot-device-center {
            top: 8px;
            width: min(232px, 66vw);
            height: auto;
            aspect-ratio: 226 / 480;
          }

          .portfolio-header-shell,
          .portfolio-mobile-menu-panel {
            width: calc(100% - 24px) !important;
          }

          .portfolio-header-shell {
            height: 60px !important;
            border-radius: 999px !important;
          }

          .portfolio-resume-button {
            min-height: 36px;
            padding: 0 11px;
            font-size: 12px;
          }

          #contact {
            padding-top: 64px !important;
            padding-bottom: 64px !important;
          }

          #contact > div {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }

          .contact-layout {
            grid-template-columns: minmax(0, 1fr);
            gap: 24px;
          }

          .contact-form-card { padding: 20px 16px; }
          .contact-form-fields { grid-template-columns: minmax(0, 1fr); gap: 15px; }
          .contact-field-message { grid-column: auto; }
          .contact-submit { width: 100%; }

          #experience {
            padding-top: 10px !important;
            padding-bottom: 10px !important;
            margin-bottom: 24px;
          }

          #education {
            padding-top: 10px !important;
            padding-bottom: 10px !important;
          }

          .experience-section-title,
          #experience .portfolio-section-title,
          .education-title {
            font-size: clamp(1.9rem, 8vw, 2.5rem) !important;
            line-height: 1.12 !important;
            letter-spacing: -0.04em !important;
            text-wrap: balance;
          }

          #about {
            padding-top: 64px !important;
            padding-bottom: 64px !important;
          }

          #about > div {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }

          .about-highlight-cards {
            grid-template-columns: minmax(0, 1fr);
            gap: 12px;
            margin-top: 24px;
          }

          .about-highlight-card {
            min-height: 0 !important;
            padding: 14px !important;
            border-radius: 14px !important;
            gap: 12px !important;
          }

          .hero-profile-shell {
            width: 100%;
            max-width: 400px;
            margin: 0 auto;
            flex-direction: column;
            align-items: stretch;
          }

          .hero-graphic-backdrop {
            inset: -7% -7% 4% -7%;
            border-radius: 26px;
          }

          .hero-graphic-orbit { width: 82%; right: -13%; top: 11%; }
          .hero-graphic-panel { width: 49%; height: 35%; border-radius: 25px; }
          .hero-graphic-panel-back { top: 8%; right: -5%; }
          .hero-graphic-panel-front { top: 37%; right: 3%; }

          .hero-profile-card,
          .hero-profile-image-frame {
            border: 0 !important;
          }

          .hero-profile-stats {
            display: flex;
            gap: 10px;
            margin-top: 12px;
          }

          .hero-profile-stat {
            position: static !important;
            inset: auto !important;
            z-index: auto !important;
            width: calc(50% - 5px);
            flex: 1 1 0;
          }

          .hero-profile-stat-card {
            height: 100%;
            padding: 10px !important;
            gap: 8px !important;
            border-radius: 12px !important;
            animation: none !important;
            transform: none !important;
            transition: none !important;
          }

          .hero-profile-stat-icon {
            width: 34px !important;
            height: 34px !important;
            flex: 0 0 34px;
            border-radius: 10px !important;
            font-size: 16px !important;
          }

          .hero-profile-stat-card p:first-child { font-size: 12px !important; }
          .hero-profile-stat-card p:last-child { font-size: 10px !important; }

          .projects-grid {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 24px !important;
          }

          .project-card-image { height: 160px !important; }
          .project-card-content { padding: 16px 16px 18px !important; gap: 12px !important; }
          .project-card-category { font-size: 11px !important; }
          .project-card-title { font-size: 18px !important; }
          .project-card-description { font-size: 14px !important; line-height: 1.55 !important; }
          .project-card-tech span { padding: 5px 8px !important; font-size: 10px !important; }
          .project-card-actions { display: flex !important; flex-wrap: wrap; gap: 10px !important; }
          .project-card-action { min-width: 110px !important; width: auto; padding: 10px 12px !important; font-size: 13px !important; }

          .portfolio-desktop-nav {
            display: none !important;
          }

          .portfolio-desktop-resume {
            display: none !important;
          }

          .portfolio-mobile-header-actions {
            display: flex !important;
            margin-left: auto;
            align-items: center;
            justify-content: flex-end;
            gap: 8px;
          }

          .portfolio-header-brand {
            gap: 8px !important;
            min-width: 0;
          }

          .portfolio-header-brand > span {
            font-size: 16px !important;
          }

          .portfolio-brand-mark {
            width: 36px !important;
            height: 36px !important;
            flex: 0 0 36px;
          }

          .portfolio-mobile-hire-btn {
            width: 88px;
            min-height: 40px;
            padding: 0 10px;
            font-size: 11px;
            letter-spacing: 0.03em;
          }

          .portfolio-mobile-menu-toggle {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            flex: 0 0 40px;
            border-radius: 12px;
          }

          .portfolio-mobile-menu-extras .portfolio-resume-button {
            width: 100%;
            min-height: 40px;
          }

          .portfolio-mobile-nav {
            display: flex !important;
          }

          .education-timeline {
            padding-left: 20px;
          }

          .education-timeline-line {
            left: 8px;
          }

          .experience-timeline-shell {
            padding-left: 20px;
          }

          .experience-timeline-line {
            left: 8px;
          }

          .education-timeline-dot,
          .experience-timeline-dot {
            display: block !important;
          }

          .education-timeline-item > div:first-child {
            min-height: 0 !important;
            align-items: flex-start !important;
            padding-left: 0 !important;
          }

          .education-timeline-date {
            flex-direction: row;
            gap: 6px;
            width: auto !important;
            min-width: 0 !important;
            padding: 7px 10px;
            transform: none;
          }

          .education-card {
            min-height: 0;
          }

          .education-card-title {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden !important;
            white-space: normal !important;
            overflow-wrap: normal;
            text-overflow: ellipsis;
            font-size: 14px !important;
            line-height: 1.3 !important;
          }

          .education-card-subtitle {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden;
            overflow-wrap: normal;
            font-size: 13px !important;
            line-height: 1.35 !important;
          }
          .education-card-head { align-items: flex-start; }
          .education-card-subtitle { margin-top: 5px; }
          .education-card-top { align-items: flex-start; gap: 8px; }
          .education-card-badge { flex-shrink: 0; padding: 6px 8px; }
          .education-card-body { font-size: 15px; line-height: 1.65; }
          .education-tag { font-size: 12px; }
          .education-metric-label,
          .education-metric-sub { font-size: 12px; }

          .experience-timeline-shell { padding-left: 20px; }
          .experience-timeline-item {
            grid-template-columns: minmax(0, 1fr);
            gap: 0;
            align-items: start;
          }
          .experience-timeline-icon { display: none; }
          .experience-timeline-line { left: 8px; }
          .experience-timeline-dot { left: -18px; }
          .experience-timeline-card { min-width: 0; }
          .experience-section-subtitle { font-size: var(--type-body) !important; }
          .experience-description { font-size: var(--type-body) !important; line-height: var(--line-body) !important; }
          .experience-period { font-size: var(--type-metadata) !important; flex-wrap: wrap; }
          .experience-skill { font-size: var(--type-helper) !important; }
        }

        @media (max-width: 520px) {
          .my-approach-icon-wrap {
            width: 122px;
            height: 122px;
          }

          .my-approach-number-badge {
            width: 42px;
            height: 42px;
            font-size: 16px;
          }

          .my-approach-icon {
            font-size: 38px;
          }

          .my-approach-title {
            font-size: 1.8rem;
            margin-top: 18px;
          }

          .my-approach-text {
            font-size: 0.95rem;
            max-width: 180px;
          }

          .experience-timeline-card,
          .education-card,
          .education-overview-card,
          .education-quote-card,
          .education-metric-box {
            border-radius: 16px;
          }

          .education-card-title {
            white-space: normal;
          }

          .experience-timeline-card {
            padding: 14px 14px 12px;
          }

          .experience-grid,
          .education-layout {
            gap: 16px;
          }
        }

        #experience .experience-timeline-card .experience-role,
        #education .experience-timeline-card .experience-role {
          font-size: 21px !important;
        }

        #experience .experience-timeline-card .experience-company,
        #education .experience-timeline-card .experience-company,
        #experience .experience-timeline-card .experience-description,
        #education .experience-timeline-card .experience-description,
        #experience .experience-detail-list li,
        #education .experience-detail-list li {
          font-size: 14px !important;
        }

        #experience .experience-highlight-panel .experience-highlight-heading,
        #education .experience-highlight-panel .experience-highlight-heading,
        #experience .experience-highlight-panel .experience-highlight-value,
        #education .experience-highlight-panel .experience-highlight-value {
          font-size: 21px !important;
        }

        #experience .experience-highlight-panel .experience-highlight-label,
        #education .experience-highlight-panel .experience-highlight-label,
        #experience .experience-highlight-panel .experience-highlight-quote,
        #education .experience-highlight-panel .experience-highlight-quote {
          font-size: 14px !important;
        }

        @media (max-width: 480px) {
          #experience .experience-timeline-card .experience-role,
          #education .experience-timeline-card .experience-role,
          #experience .experience-highlight-panel .experience-highlight-heading,
          #education .experience-highlight-panel .experience-highlight-heading,
          #experience .experience-highlight-panel .experience-highlight-value,
          #education .experience-highlight-panel .experience-highlight-value {
            font-size: 19px !important;
          }
        }

        @media (max-width: 767px) {
          #home {
            padding-bottom: 32px !important;
          }

          main > section:not(#home) {
            padding-top: 32px !important;
            padding-bottom: 32px !important;
          }

          main > section + section {
            margin-top: 24px;
          }

          #experience {
            margin-bottom: 0 !important;
          }

          #experience .experience-section-intro,
          #education .experience-section-intro,
          #skills > div > div:first-child,
          #ai-tools > div > div:first-child,
          #projects > div:nth-child(2) > div:first-child,
          #contact > div > div:first-child {
            margin-bottom: 24px !important;
          }

          .about-layout,
          .about-highlight-cards,
          .my-approach-grid,
          .experience-grid,
          .experience-timeline-shell,
          #skills > div > div:nth-child(2),
          #ai-tools > div > div:nth-child(2),
          .projects-grid,
          .contact-layout,
          .contact-form-fields {
            gap: 16px !important;
          }

          .about-highlight-cards {
            margin-top: 24px;
          }

          .careerpilot-showcase-layout {
            gap: 24px;
            padding-top: 0;
            padding-bottom: 0;
          }

          .careerpilot-laptop-shell {
            padding-top: 0;
            padding-bottom: 0;
          }

          .careerpilot-laptop-heading {
            margin-bottom: 24px;
          }
        }

        #experience .experience-timeline-card .experience-company,
        #education .experience-timeline-card .experience-company {
          font-family: inherit !important;
          font-size: 14px !important;
          font-style: normal;
          font-weight: 500 !important;
          line-height: 1.5 !important;
          letter-spacing: normal !important;
        }

        #experience .experience-timeline-card .experience-description,
        #education .experience-timeline-card .experience-description,
        #experience .experience-detail-list li,
        #education .experience-detail-list li,
        #experience .experience-highlight-panel .experience-highlight-label,
        #education .experience-highlight-panel .experience-highlight-label {
          font-family: inherit !important;
          font-size: 14px !important;
          font-style: normal;
          font-weight: 400 !important;
          line-height: 1.5 !important;
          letter-spacing: normal !important;
        }
      `}</style>

      <header
        style={{
          position: "fixed",
          top: "14px",
          zIndex: 50,
          width: "100%",
          pointerEvents: "none",
        }}
      >
        <div
          className="portfolio-header-shell"
          style={{
            maxWidth: "1280px",
            width: "calc(100% - 48px)",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            pointerEvents: "auto",
          }}
        >
          <a
            href="#home"
            className="portfolio-header-brand"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              color: "white",
              zIndex: 2,
            }}
          >
            <div
              className="portfolio-brand-mark"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                background: "linear-gradient(to top right, #6366f1, #06b6d4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: "18px",
                boxShadow: "0 4px 16px rgba(99, 102, 241, 0.3)",
              }}
            >
              M
            </div>
            <span
              style={{
                fontSize: "18px",
                fontWeight: "bold",
                letterSpacing: "-0.01em",
              }}
            >
              Manish
            </span>
          </a>

          <nav className="portfolio-desktop-nav" aria-label="Primary navigation">
            {portfolioNav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`portfolio-desktop-nav-link ${activeSection === item.label ? "active" : ""}`}
                aria-current={activeSection === item.label ? "page" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="/Manish_resumeB26.pdf"
            download="Manish_resumeB26.pdf"
            className="portfolio-resume-button portfolio-desktop-resume"
            aria-label="Download resume PDF"
          >
            <i className="fa-solid fa-download" aria-hidden="true" />
            Resume
          </a>

          <div className="portfolio-mobile-header-actions">
            <a
              href="#contact"
              className="portfolio-mobile-hire-btn"
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </a>
            <button
              type="button"
              aria-controls="portfolio-mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="portfolio-mobile-menu-toggle"
            >
              <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
            </button>
          </div>
        </div>

        <div
          id="portfolio-mobile-menu"
          className={`portfolio-mobile-menu-panel ${menuOpen ? "is-open" : ""}`}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          style={{
            maxWidth: "1280px",
            width: "calc(100% - 48px)",
            margin: "8px auto 0",
            padding: "10px",
            borderRadius: "22px",
            border: "1px solid rgba(148, 163, 184, 0.12)",
            background: "rgba(11, 15, 25, 0.94)",
            boxShadow: "0 16px 38px rgba(2, 6, 23, 0.32)",
            backdropFilter: "blur(18px)",
            pointerEvents: "auto",
          }}
        >
          <nav
            className="portfolio-mobile-nav"
            aria-label="Mobile navigation"
            style={{ display: "flex" }}
          >
            {portfolioNav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`portfolio-mobile-nav-link ${activeSection === item.label ? "active" : ""}`}
                aria-current={activeSection === item.label ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="portfolio-mobile-menu-extras">
            <a
              href="/Manish_resumeB26.pdf"
              download="Manish_resumeB26.pdf"
              className="portfolio-resume-button"
              onClick={() => setMenuOpen(false)}
              aria-label="Download resume PDF"
            >
              <i className="fa-solid fa-download" aria-hidden="true" />
              Download Resume
            </a>
            <div className="portfolio-mobile-menu-contact" aria-label="Contact options">
              <a href="mailto:manish25er@gmail.com" onClick={() => setMenuOpen(false)}>
                <i className="fa-regular fa-envelope" aria-hidden="true" /> Email
              </a>
              <a href="tel:+917087338600" onClick={() => setMenuOpen(false)}>
                <i className="fa-solid fa-phone" aria-hidden="true" /> Call
              </a>
            </div>
          </div>
        </div>
      </header>

      <main style={{ position: "relative", zIndex: 10 }}>
        <section
          id="home"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            paddingTop: "140px",
            paddingBottom: "96px",
          }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 24px",
              width: "100%",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "48px",
              alignItems: "center",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              <div
                className="glass-panel"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  borderRadius: "9999px",
                  color: "#a5d6ff",
                  fontSize: "14px",
                  fontWeight: "500",
                  width: "fit-content",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#06b6d4",
                  }}
                />
                <span>Available for new opportunities</span>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <h2 className="portfolio-greeting"
                  style={{
                    fontSize: "18px",
                    fontWeight: "500",
                    color: "#cbd5e1",
                    margin: 0,
                  }}
                >
                  Hey there, welcome!
                </h2>
                <h1 className="portfolio-page-heading"
                  style={{
                    fontSize: "clamp(2rem, 4.2vw, 3.1rem)",
                    fontWeight: "800",
                    letterSpacing: "-0.03em",
                    color: "white",
                    lineHeight: 1.12,
                    margin: 0,
                  }}
                >
                  <span>I'm </span>
                  <span
                    style={{
                      background: "linear-gradient(100deg, #e0f2fe 0%, #67e8f9 48%, #60a5fa 100%)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                      filter: "drop-shadow(0 0 18px rgba(34, 211, 238, .16))",
                    }}
                  >
                    Manish Kumar
                  </span>
                </h1>
                <div
                  className="portfolio-typewriter-shell"
                  style={{
                    fontSize: "clamp(1.35rem, 3.2vw, 1.8rem)",
                    fontWeight: "700",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.3,
                    minHeight: "60px",
                  }}
                >
                  <span style={{ color: "#cbd5e1" }}>A </span>
                  <span className="portfolio-typewriter-highlight">
                    <TypewriterText phrases={rotatingHeroPhrases} />
                  </span>
                </div>
              </div>

              <p
                style={{
                  fontSize: "18px",
                  color: "#cbd5e1",
                  lineHeight: 1.6,
                  maxWidth: "500px",
                  margin: 0,
                }}
              >
                I am a passionate software developer dedicated to crafting
                robust, scalable applications and delivering exceptional user
                experiences through clean code.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  paddingTop: "8px",
                  flexWrap: "wrap",
                }}
              >
                <a
                  href="#contact"
                  style={{
                    padding: "12px 32px",
                    borderRadius: "12px",
                    background: "linear-gradient(to right, #6366f1, #06b6d4)",
                    color: "white",
                    fontWeight: "600",
                    fontSize: "16px",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    boxShadow: "0 0 20px rgba(99, 102, 241, 0.3)",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.transform = "translateY(-2px)")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.transform = "translateY(0)")
                  }
                >
                  <i className="fa-regular fa-paper-plane" />
                  <span>Get In Touch</span>
                </a>
                <button
                  style={{
                    padding: "12px 32px",
                    borderRadius: "12px",
                    background: "rgba(255, 255, 255, 0.1)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#cbd5e1",
                    fontWeight: "600",
                    fontSize: "16px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "all 0.3s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(255, 255, 255, 0.2)";
                    e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "rgba(255, 255, 255, 0.1)";
                    e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                  <i className="fa-solid fa-arrow-down" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>

            <div
              className="hero-profile-shell"
              style={{
                display: "flex",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <div className="hero-graphic-backdrop" aria-hidden="true">
                <div className="hero-graphic-grid" />
                <div className="hero-graphic-orbit" />
                <div className="hero-graphic-panel hero-graphic-panel-back" />
                <div className="hero-graphic-panel hero-graphic-panel-front" />
                <span className="hero-graphic-dot" style={{ top: "18%", right: "24%" }} />
                <span className="hero-graphic-dot" style={{ top: "43%", right: "82%" }} />
                <span className="hero-graphic-dot" style={{ top: "71%", right: "10%" }} />
                <span className="hero-graphic-dot" style={{ top: "88%", right: "49%", opacity: .45 }} />
              </div>
              <div
                className="glass-card hero-profile-card"
                style={{
                  borderRadius: "24px",
                  padding: "16px",
                  maxWidth: "400px",
                  width: "100%",
                  background: "transparent",
                  border: "1px solid rgba(148, 163, 184, 0.08)",
                  backdropFilter: "none",
                  boxShadow: "none",
                }}
              >
                <div
                  className="hero-profile-image-frame"
                  style={{
                    position: "relative",
                    borderRadius: "16px",
                    overflow: "hidden",
                    aspectRatio: "4/5",
                    background: "transparent",
                    border: "1px solid rgba(148, 163, 184, 0.08)",
                  }}
                >
                  <img
                    src={profileImage}
                    alt="Manish Kumar"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                      transition: "none",
                      filter: "none",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "transparent",
                    }}
                  />
                  <div
                    className="glass-panel"
                    style={{
                      position: "absolute",
                      bottom: "16px",
                      left: "16px",
                      right: "16px",
                      padding: "12px",
                      borderRadius: "12px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        color: "#cbd5e1",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <span
                          style={{
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            background: "#10b981",
                          }}
                        />
                        Available
                      </span>
                      <span style={{ color: "#06b6d4" }}>&lt;dev/&gt;</span>
                    </div>
                  </div>
                </div>

                <div className="hero-profile-stats">
                <div
                  className="hero-profile-stat"
                  style={{
                    position: "absolute",
                    top: "-20px",
                    left: "-20px",
                    zIndex: 20,
                  }}
                >
                  <div
                    className="glass-panel hero-profile-stat-card"
                    style={{
                      padding: "16px",
                      borderRadius: "16px",
                      display: "flex",
                      gap: "12px",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "12px",
                        background: "linear-gradient(135deg, #6366f1, #06b6d4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "24px",
                      }}
                      className="hero-profile-stat-icon"
                    >
                      <i
                        className="fa-solid fa-briefcase"
                        style={{ color: "white" }}
                      />
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: "18px",
                          fontWeight: "800",
                          color: "white",
                          margin: 0,
                        }}
                      >
                        1+ Year
                      </p>
                      <p
                        style={{
                          fontSize: "12px",
                          color: "#cbd5e1",
                          margin: "4px 0 0 0",
                        }}
                      >
                        Experience
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className="hero-profile-stat"
                  style={{
                    position: "absolute",
                    bottom: "-20px",
                    right: "-20px",
                    zIndex: 20,
                  }}
                >
                  <div
                    className="glass-panel hero-profile-stat-card"
                    style={{
                      padding: "12px 16px",
                      borderRadius: "16px",
                      display: "flex",
                      gap: "12px",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        background: "linear-gradient(135deg, #10b981, #14b8a6)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "18px",
                      }}
                      className="hero-profile-stat-icon"
                    >
                      <i
                        className="fa-solid fa-circle-check"
                        style={{ color: "white" }}
                      />
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: "13px",
                          fontWeight: "700",
                          color: "white",
                          margin: 0,
                        }}
                      >
                        5+ Projects
                      </p>
                      <p
                        style={{
                          fontSize: "11px",
                          color: "#cbd5e1",
                          margin: "2px 0 0 0",
                        }}
                      >
                        Completed
                      </p>
                    </div>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          style={{
            paddingTop: "96px",
            paddingBottom: "96px",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            background: "rgba(11, 15, 25, 0.96)",
          }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 24px",
            }}
          >
            <div className="about-layout">
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#3eaaff",
                    fontSize: "15px",
                    fontWeight: "700",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    marginBottom: "22px",
                  }}
                >
                  <span style={{ fontSize: "12px", display: "inline-block" }}>
                    ●
                  </span>
                  <span>About</span>
                </div>

                <h3 className="portfolio-section-title"
                  style={{
                    fontSize: "clamp(2.3rem, 4vw, 3.5rem)",
                    fontWeight: "800",
                    letterSpacing: "-0.06em",
                    color: "white",
                    margin: 0,
                    lineHeight: 1.02,
                  }}
                >
                  A little about{" "}
                  <span style={{ color: "#3eaaff" }}>how I work</span>
                </h3>

                <p
                  style={{
                    color: "#dfe8f7",
                    fontSize: "22px",
                    lineHeight: 1.55,
                    maxWidth: "760px",
                    margin: "24px 0 0",
                  }}
                >
                  I build practical and user-friendly web applications using
                  modern technologies. I enjoy solving real-world problems and
                  continuously learning to create better and more efficient
                  solutions.
                </p>

                <div style={{ marginTop: "34px" }}>
                  <h4
                    style={{
                      fontSize: "clamp(2rem, 3vw, 2.8rem)",
                      fontWeight: "800",
                      color: "white",
                      margin: 0,
                      letterSpacing: "-0.06em",
                    }}
                  >
                    My approach
                  </h4>

                  <div className="my-approach-grid">
                    <div className="my-approach-connector" />

                    {[
                      {
                        number: "01",
                        title: "Understand",
                        text: "I learn the problem, explore requirements and plan the right solution.",
                        icon: "fa-file-lines",
                        iconColor: "#8ed8ff",
                      },
                      {
                        number: "02",
                        title: "Build",
                        text: "I develop clean, maintainable and scalable applications.",
                        icon: "fa-code",
                        iconColor: "#8ed8ff",
                      },
                      {
                        number: "03",
                        title: "Improve",
                        text: "I test, optimize and keep learning to make it better.",
                        icon: "fa-chart-line",
                        iconColor: "#8ed8ff",
                      },
                    ].map((item, index) => (
                      <div key={item.number} className="my-approach-item">
                        <div className="my-approach-icon-wrap">
                          <div className="my-approach-number-badge">
                            {item.number}
                          </div>

                          <i
                            className={`fa-solid ${item.icon} my-approach-icon`}
                            style={{ color: item.iconColor }}
                          />
                        </div>

                        <h5 className="my-approach-title">{item.title}</h5>

                        <p className="my-approach-text">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                style={{
                  position: "relative",
                  background: "rgba(11, 17, 30, 0.9)",
                  border: "1px solid rgba(107, 160, 255, 0.35)",
                  borderRadius: "22px",
                  padding: "18px 18px 8px",
                  boxShadow: "inset 0 0 0 1px rgba(59,130,246,0.08)",
                }}
              >
                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: "800",
                    color: "white",
                    marginBottom: "18px",
                    paddingBottom: "10px",
                    borderBottom: "1px solid rgba(148,163,184,0.14)",
                  }}
                >
                  At a glance
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(148,163,184,0.14)",
                  }}
                >
                  <div
                    style={{
                      width: "54px",
                      height: "54px",
                      borderRadius: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(59,130,246,0.12)",
                      border: "1px solid rgba(96, 165, 250, 0.3)",
                      fontSize: "24px",
                    }}
                  >
                    💼
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "12px",
                        color: "#a5d6ff",
                        marginBottom: "3px",
                      }}
                    >
                      Current role
                    </div>
                    <div
                      style={{
                        fontSize: "20px",
                        color: "white",
                        fontWeight: "700",
                      }}
                    >
                      Full-Stack Developer & AI Solutions Engineer
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: "18px 0 12px",
                    borderBottom: "1px solid rgba(148,163,184,0.14)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      color: "#dbeafe",
                      fontSize: "20px",
                      fontWeight: "700",
                      marginBottom: "12px",
                    }}
                  >
                    <span style={{ fontSize: "20px" }}>🗓️</span>
                    <span>Experience</span>
                  </div>

                  <div style={{ position: "relative", paddingLeft: "18px" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "6px",
                        top: "12px",
                        bottom: "12px",
                        width: "2px",
                        background: "rgba(59,130,246,0.35)",
                      }}
                    />

                    <div style={{ position: "relative", marginBottom: "18px" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: "-18px",
                          top: "8px",
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          background: "#3eaaff",
                          boxShadow: "0 0 0 4px rgba(59,130,246,0.18)",
                        }}
                      />
                      <div
                        style={{
                          fontSize: "15px",
                          fontWeight: "700",
                          color: "white",
                        }}
                      >
                        ThinkNext
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          color: "#dbeafe",
                          marginTop: "4px",
                        }}
                      >
                        Software Engineer Intern
                      </div>
                      <div
                        style={{
                          fontSize: "13px",
                          color: "#b8c5dc",
                          marginTop: "2px",
                        }}
                      >
                        Jan 2025 – Sep 2025
                      </div>
                    </div>

                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: "-18px",
                          top: "8px",
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          background: "#3eaaff",
                          boxShadow: "0 0 0 4px rgba(59,130,246,0.18)",
                        }}
                      />
                      <div
                        style={{
                          fontSize: "15px",
                          fontWeight: "700",
                          color: "white",
                        }}
                      >
                        Binary Data
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          color: "#dbeafe",
                          marginTop: "4px",
                        }}
                      >
                        Full-Stack Developer
                      </div>
                      <div
                        style={{
                          fontSize: "13px",
                          color: "#b8c5dc",
                          marginTop: "2px",
                        }}
                      >
                        Dec 2025 – Present
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "18px 0 12px",
                  }}
                >
                  <div
                    style={{
                      width: "54px",
                      height: "54px",
                      borderRadius: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(59,130,246,0.12)",
                      border: "1px solid rgba(96, 165, 250, 0.3)",
                      fontSize: "24px",
                    }}
                  >
                    🎓
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "18px",
                        fontWeight: "700",
                        color: "white",
                        marginBottom: "4px",
                      }}
                    >
                      Education
                    </div>
                    <div
                      style={{
                        fontSize: "15px",
                        color: "#dbeafe",
                        fontWeight: "600",
                      }}
                    >
                      B.Tech in Computer Science
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#b8c5dc",
                        marginTop: "2px",
                      }}
                    >
                      Chandigarh Group of Colleges
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="about-highlight-cards"
            >
              {[
                {
                  value: "10+",
                  label: "Projects",
                  sub: "Built and deployed web applications",
                  icon: "◫",
                },
                {
                  value: "Laravel • PHP • React",
                  label: "",
                  sub: "",
                  icon: "🧩",
                  centered: true,
                },
                {
                  value: "Always learning",
                  label: "",
                  sub: "Exploring new tools and improving my skills",
                  icon: "📊",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="about-highlight-card"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    background: "rgba(15, 23, 42, 0.58)",
                    border: "1px solid rgba(148, 163, 184, 0.18)",
                    borderRadius: "18px",
                    padding: "18px 18px",
                    minHeight: "84px",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "rgba(59,130,246,0.12)",
                      border: "1px solid rgba(96, 165, 250, 0.28)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                    }}
                  >
                    {item.icon}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: item.centered ? "15px" : "20px",
                        color: "white",
                        fontWeight: "800",
                        lineHeight: 1.2,
                      }}
                    >
                      {item.value}
                    </div>
                    {item.label ? (
                      <div
                        style={{
                          fontSize: "12px",
                          color: "#cbd5e1",
                          marginTop: "4px",
                        }}
                      >
                        {item.label}
                      </div>
                    ) : null}
                    {item.sub ? (
                      <div
                        style={{
                          fontSize: "12px",
                          color: "#cbd5e1",
                          marginTop: "4px",
                        }}
                      >
                        {item.sub}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="experience"
          style={{
            paddingTop: "96px",
            paddingBottom: "96px",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            background: "rgba(7, 12, 20, 0.96)",
          }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 24px",
            }}
          >
            <header className="experience-section-intro">
              <div className="experience-section-badge">
                <i
                  className="fa-solid fa-briefcase"
                  aria-hidden="true"
                />
                <span>Experience</span>
              </div>
              <h3 className="portfolio-section-title experience-heading">
                My Work Experience
              </h3>
              <p className="experience-section-subtitle">
                Hands-on experience building and maintaining modern web applications.
              </p>
            </header>

            <div className="experience-grid">
              <aside className="experience-highlight-panel" aria-label="Career highlights">
                <h4 className="experience-highlight-heading">Career Highlights</h4>
                <div className="experience-highlight-list">
                  <div className="experience-highlight-item">
                    <strong className="experience-highlight-value">1+ Year</strong>
                    <span className="experience-highlight-label">Professional Experience</span>
                  </div>
                  <div className="experience-highlight-item">
                    <strong className="experience-highlight-value">Full-Stack</strong>
                    <span className="experience-highlight-label">Primary Focus</span>
                  </div>
                  <div className="experience-highlight-item">
                    <strong className="experience-highlight-value">6+ Technologies</strong>
                    <span className="experience-highlight-label">Core Tech Stack</span>
                  </div>
                </div>
                <div
                  className="experience-highlight-tech-box"
                  aria-label="Core technologies"
                >
                  {["PHP", "Laravel", "MySQL", "JavaScript", "REST API", "Git"].map(
                    (skill) => (
                      <span key={skill}>{skill}</span>
                    ),
                  )}
                </div>
                <p className="experience-highlight-quote">
                  “Driven by building clean, scalable architectures and solving real-world challenges.”
                </p>
              </aside>

              <div className="experience-timeline-shell">
                <div className="experience-timeline-line" />

                {experience.map((exp) => {
                  const isThinkNext = exp.company === "ThinkNext";

                  return (
                    <div
                      key={exp.company}
                      className="experience-timeline-item"
                    >
                      <div
                        className="experience-timeline-dot"
                        style={{
                          background: isThinkNext ? "#fb7185" : "#34d399",
                          boxShadow: `0 0 0 3px ${isThinkNext ? "rgba(251, 113, 133, 0.12)" : "rgba(52, 211, 153, 0.12)"}`,
                        }}
                        aria-hidden="true"
                      />
                      <div className="experience-timeline-card">
                        <div className="experience-card-head">
                          <div className="experience-card-main">
                            <div
                              className="experience-company-mark"
                              style={{
                                background: isThinkNext
                                  ? "linear-gradient(135deg, #fb7185, #ef4444)"
                                  : "linear-gradient(135deg, #34d399, #059669)",
                              }}
                              aria-hidden="true"
                            >
                              {exp.logo}
                            </div>
                            <div className="experience-card-title-group">
                              <div className="experience-company">{exp.company}</div>
                              <div className="experience-role">{exp.title}</div>
                              <div className="experience-period">
                                {exp.period}
                              </div>
                            </div>
                          </div>
                          <span
                            className="experience-status"
                            style={{
                              color: isThinkNext ? "#fbbf77" : "#6ee7b7",
                              background: isThinkNext
                                ? "rgba(245, 158, 11, 0.1)"
                                : "rgba(16, 185, 129, 0.1)",
                              border: `1px solid ${isThinkNext ? "rgba(245, 158, 11, 0.2)" : "rgba(16, 185, 129, 0.2)"}`,
                            }}
                          >
                            {exp.status}
                          </span>
                        </div>
                        <p className="experience-description">{exp.description}</p>
                        <ul className="experience-detail-list">
                          {exp.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                        <div className="experience-card-skills">
                          {exp.skills.map((skill) => (
                            <span className="experience-skill" key={skill}>
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="education-section">
          <div className="education-shell">
            <header className="experience-section-intro">
              <div className="experience-section-badge">
                <i
                  className="fa-solid fa-graduation-cap"
                />
                <span>Education</span>
              </div>

              <h3 className="portfolio-section-title experience-heading">
                My <span>Education</span> Journey
              </h3>

              <p className="experience-section-subtitle">
                Computer science studies built my software development foundation.
              </p>
            </header>

            <div className="experience-grid">
              <aside
                className="experience-highlight-panel"
                aria-label="Education highlights"
              >
                <h4 className="experience-highlight-heading">
                  Building a Strong Foundation
                </h4>
                <div className="experience-highlight-list">
                  <div className="experience-highlight-item">
                    <span className="experience-highlight-label">
                      From school fundamentals to B.Tech projects, each step
                      strengthened my computer science skills.
                    </span>
                  </div>
                  <div className="experience-highlight-item">
                    <strong className="experience-highlight-value">3</strong>
                    <span className="experience-highlight-label">
                      Academic Milestones
                    </span>
                    <span className="experience-highlight-label">
                      10th → Diploma → B.Tech
                    </span>
                  </div>
                  <div className="experience-highlight-item">
                    <strong className="experience-highlight-value">
                      Computer Science
                    </strong>
                    <span className="experience-highlight-label">
                      Technology and problem solving
                    </span>
                  </div>
                  <div className="experience-highlight-item">
                    <strong className="experience-highlight-value">
                      Practical Learning
                    </strong>
                    <span className="experience-highlight-label">
                      Skills built through practice
                    </span>
                  </div>
                  <div className="experience-highlight-item">
                    <strong className="experience-highlight-value">
                      Career Preparation
                    </strong>
                    <span className="experience-highlight-label">
                      Preparing for software development
                    </span>
                  </div>
                </div>
                <p className="experience-highlight-quote">
                  “Learning that helps me build real-world solutions.”
                </p>
              </aside>

              <div className="experience-timeline-shell">
                <div className="experience-timeline-line" />

                {[
                  {
                    year: "2018 - 2019",
                    duration: "1 Year",
                    title: "Matriculation (10th)",
                    subtitle: "BSEB Board",
                    logo: bsebLogo,
                    description:
                      "Built foundations in core subjects and analytical thinking.",
                    details: [
                      "Strengthened understanding of core academic subjects.",
                      "Developed analytical thinking through general education.",
                    ],
                    color: "#60a5fa",
                    tagColor: "rgba(96,165,250,0.12)",
                    tagBorder: "rgba(96,165,250,0.25)",
                    iconBg: "linear-gradient(135deg, #dbeafe, #bfdbfe)",
                    iconText: "#0f172a",
                    tagText: "#dbeafe",
                    focus: [
                      "General Education",
                      "Basic Computer Knowledge",
                      "Analytical Thinking",
                    ],
                    icon: "☰",
                    label: "10th",
                  },
                  {
                    year: "2019 - 2022",
                    duration: "3 Years",
                    title: "Diploma in Computer Science Engineering",
                    subtitle: "Sri Sukhmani Polytechnic College, Dera-Bassi",
                    logo: sriSukhmaniLogo,
                    description:
                      "Learned programming, web development, and databases.",
                    details: [
                      "Studied programming concepts and web development.",
                      "Built database knowledge through computer science coursework.",
                    ],
                    color: "#34d399",
                    tagColor: "rgba(16,185,129,0.12)",
                    tagBorder: "rgba(16,185,129,0.28)",
                    iconBg: "linear-gradient(135deg, #d1fae5, #bbf7d0)",
                    iconText: "#166534",
                    tagText: "#d1fae5",
                    focus: [
                      "Programming Basics",
                      "Web Development",
                      "Database Fundamentals",
                    ],
                    icon: "⚙",
                    label: "Diploma",
                  },
                  {
                    year: "2022 - 2025",
                    duration: "3 Years",
                    title: "B.Tech in Computer Science Engineering",
                    subtitle: "Chandigarh Group of Colleges, Landran",
                    logo: cgcLandranLogo,
                    description:
                      "Built software skills through coursework and practical projects.",
                    details: [
                      "Applied software concepts through practical projects.",
                      "Expanded knowledge of advanced programming and modern technologies.",
                    ],
                    color: "#a78bfa",
                    tagColor: "rgba(168,85,247,0.12)",
                    tagBorder: "rgba(168,85,247,0.28)",
                    iconBg: "linear-gradient(135deg, #ede9fe, #ddd6fe)",
                    iconText: "#4c1d95",
                    tagText: "#e9d5ff",
                    focus: [
                      "Advanced Programming",
                      "Software Development",
                      "Modern Technologies",
                    ],
                    icon: "✦",
                    label: "B.Tech",
                  },
                ].map((item) => (
                  <div key={item.title} className="experience-timeline-item">
                    <div
                      className="experience-timeline-dot"
                      style={{
                        background: item.color,
                        boxShadow: `0 0 0 3px ${item.tagColor}`,
                      }}
                      aria-hidden="true"
                    />
                    <article className="experience-timeline-card education-timeline-card">
                      <div className="experience-card-head">
                        <div className="experience-card-main">
                          <div
                            className="experience-company-mark education-company-mark"
                            style={{
                              background: item.logo ? "#f8fafc" : item.iconBg,
                              color: item.iconText,
                            }}
                          >
                            {item.logo ? (
                              <img src={item.logo} alt={`${item.subtitle} logo`} />
                            ) : (
                              item.icon
                            )}
                          </div>
                          <div className="experience-card-title-group">
                            <div
                              className="experience-company"
                              style={{ color: item.color }}
                            >
                              {item.subtitle}
                            </div>
                            <div className="experience-role">{item.title}</div>
                            <div className="experience-period education-card-period">
                              {item.year} · {item.duration}
                            </div>
                          </div>
                        </div>
                        <span
                          className="experience-status"
                          style={{
                            background: item.tagColor,
                            border: `1px solid ${item.tagBorder}`,
                            color: item.tagText,
                          }}
                        >
                          {item.label}
                        </span>
                      </div>

                      <p className="experience-description">{item.description}</p>
                      <ul className="experience-detail-list">
                        {item.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>

                      <div className="education-card-focus-wrap">
                        <div className="experience-highlight-heading">
                          Key Focus
                        </div>
                        <div className="experience-card-skills">
                          {item.focus.map((focusItem) => (
                            <span
                              key={focusItem}
                              className="experience-skill"
                            >
                              {focusItem}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="skills"
          style={{
            paddingTop: "96px",
            paddingBottom: "96px",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 24px",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <h2
                style={{
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "0.05em",
                  color: "#6366f1",
                  textTransform: "uppercase",
                  margin: "0 0 8px 0",
                }}
              >
                Expertise
              </h2>
              <h3 className="portfolio-section-title"
                style={{
                  fontSize: "clamp(1.7rem, 3vw, 2.2rem)",
                  fontWeight: "bold",
                  color: "white",
                  margin: "0 0 24px 0",
                }}
              >
                Skills & Tools
              </h3>
              <div
                style={{
                  width: "80px",
                  height: "4px",
                  background: "linear-gradient(to right, #6366f1, #06b6d4)",
                  borderRadius: "9999px",
                  margin: "0 auto",
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "32px",
              }}
            >
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="glass-card"
                  style={{
                    padding: "32px",
                    borderRadius: "24px",
                  }}
                >
                  <div
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "16px",
                      background:
                        group.color === "indigo"
                          ? "rgba(99, 102, 241, 0.1)"
                          : group.color === "cyan"
                            ? "rgba(6, 182, 212, 0.1)"
                            : "rgba(16, 185, 129, 0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "28px",
                      marginBottom: "16px",
                      color:
                        group.color === "indigo"
                          ? "#6366f1"
                          : group.color === "cyan"
                            ? "#06b6d4"
                            : "#10b981",
                      border: `1px solid ${group.color === "indigo" ? "rgba(99, 102, 241, 0.2)" : group.color === "cyan" ? "rgba(6, 182, 212, 0.2)" : "rgba(16, 185, 129, 0.2)"}`,
                    }}
                  >
                    {group.icon}
                  </div>
                  <h4
                    style={{
                      fontSize: "18px",
                      fontWeight: "bold",
                      color: "white",
                      marginBottom: "16px",
                    }}
                  >
                    {group.title}
                  </h4>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          fontSize: "13px",
                          padding: "6px 12px",
                          background: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                          borderRadius: "8px",
                          color: "#cbd5e1",
                          transition: "all 0.3s",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = "rgba(99, 102, 241, 0.2)";
                          e.target.style.borderColor =
                            "rgba(99, 102, 241, 0.5)";
                          e.target.style.color = "#a5d6ff";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background =
                            "rgba(255, 255, 255, 0.05)";
                          e.target.style.borderColor =
                            "rgba(255, 255, 255, 0.1)";
                          e.target.style.color = "#cbd5e1";
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="ai-tools"
          style={{
            paddingTop: "96px",
            paddingBottom: "96px",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 24px",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <div
                className="glass-panel"
                style={{
                  display: "inline-block",
                  padding: "8px 16px",
                  borderRadius: "9999px",
                  marginBottom: "16px",
                  fontSize: "12px",
                  fontWeight: "700",
                  letterSpacing: "0.05em",
                  color: "#6366f1",
                }}
              >
                MY AI TOOLS
              </div>
              <h3 className="portfolio-section-title"
                style={{
                  fontSize: "clamp(1.7rem, 3vw, 2.2rem)",
                  fontWeight: "bold",
                  color: "white",
                  margin: "0 0 24px 0",
                }}
              >
                Workflow and productivity stack
              </h3>
              <div
                style={{
                  width: "80px",
                  height: "4px",
                  background: "linear-gradient(to right, #6366f1, #06b6d4)",
                  borderRadius: "9999px",
                  margin: "0 auto",
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "16px",
              }}
            >
              {aiTools.map((tool) => (
                <div
                  key={tool.name}
                  className="glass-card"
                  style={{
                    padding: "20px",
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      background:
                        tool.color === "sky"
                          ? "rgba(14, 165, 233, 0.1)"
                          : tool.color === "slate"
                            ? "rgba(100, 116, 139, 0.1)"
                            : tool.color === "purple"
                              ? "rgba(168, 85, 247, 0.1)"
                              : tool.color === "emerald"
                                ? "rgba(16, 185, 129, 0.1)"
                                : tool.color === "indigo"
                                  ? "rgba(99, 102, 241, 0.1)"
                                  : tool.color === "orange"
                                    ? "rgba(249, 115, 22, 0.1)"
                                    : tool.color === "pink"
                                      ? "rgba(236, 72, 153, 0.1)"
                                      : "rgba(71, 85, 105, 0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      border: `1px solid ${
                        tool.color === "sky"
                          ? "rgba(14, 165, 233, 0.2)"
                          : tool.color === "slate"
                            ? "rgba(100, 116, 139, 0.2)"
                            : tool.color === "purple"
                              ? "rgba(168, 85, 247, 0.2)"
                              : tool.color === "emerald"
                                ? "rgba(16, 185, 129, 0.2)"
                                : tool.color === "indigo"
                                  ? "rgba(99, 102, 241, 0.2)"
                                  : tool.color === "orange"
                                    ? "rgba(249, 115, 22, 0.2)"
                                    : tool.color === "pink"
                                      ? "rgba(236, 72, 153, 0.2)"
                                      : "rgba(71, 85, 105, 0.2)"
                      }`,
                    }}
                  >
                    {tool.icon}
                  </div>
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#cbd5e1",
                    }}
                  >
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="careerpilot-showcase"
          className="careerpilot-showcase-section"
          aria-labelledby="careerpilot-showcase-title"
        >
          <div className="careerpilot-showcase-layout">
            <div className="careerpilot-showcase-copy">
              <span className="careerpilot-showcase-badge">
                AI-Powered Career Platform
              </span>
              <h2
                id="careerpilot-showcase-title"
                className="careerpilot-showcase-title"
              >
                CareerPilot AI
              </h2>
              <p className="careerpilot-showcase-description">
                An AI-powered career platform designed to help users manage
                their skills, resumes, job applications, interview preparation
                and career progress.
              </p>

              <div
                className="careerpilot-showcase-techs"
                aria-label="Technologies used"
              >
                {["Laravel", "PHP", "MySQL", "JavaScript", "AI"].map((tech) => (
                  <span className="careerpilot-showcase-tech" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="careerpilot-showcase-actions">
                <a
                  className="careerpilot-showcase-live-link"
                  href="https://apps.manishpro.in"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Live Project
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <p className="careerpilot-showcase-note">
                Explore mobile screenshots of the Dashboard, Resumes,
                Resume Details and Resume Builder pages.
              </p>
            </div>

            <div>
              <div className="careerpilot-device-stage">
                {careerPilotScreens.map((screen, index) => {
                  const position = ["left", "center", "right"][index];

                  return (
                    <div
                      className={`careerpilot-device careerpilot-device-${position}`}
                      key={screen.id}
                      aria-hidden={position !== "center"}
                    >
                      <div className="careerpilot-device-screen">
                        <div
                          className="careerpilot-device-screen-content"
                          key={`${screen.id}-screen`}
                        >
                          {screen.kind === "image" ? (
                            <img src={screen.src} alt={screen.description} />
                          ) : (
                            <iframe
                              src={screen.src}
                              title={screen.description}
                              loading="lazy"
                              tabIndex={position === "center" ? 0 : -1}
                              referrerPolicy="strict-origin-when-cross-origin"
                              style={{
                                pointerEvents:
                                  position === "center" ? "auto" : "none",
                              }}
                            />
                          )}
                        </div>
                        <span className="careerpilot-device-notch" />
                        <span className="careerpilot-device-label">
                          {screen.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className="careerpilot-showcase-controls"
                aria-label="CareerPilot AI screen controls"
              >
                <button
                  type="button"
                  className="careerpilot-showcase-control"
                  aria-label="Show previous CareerPilot screen"
                  onClick={() =>
                    setCareerPilotScreenIndex(
                      (index) =>
                        (index +
                          careerPilotShowcaseScreens.length -
                          1) %
                        careerPilotShowcaseScreens.length,
                    )
                  }
                >
                  <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                </button>
                <span
                  className="careerpilot-showcase-counter"
                  aria-live="polite"
                >
                  {careerPilotShowcaseScreens[careerPilotScreenIndex].label}
                  {" · "}
                  {careerPilotScreenIndex + 1} /{" "}
                  {careerPilotShowcaseScreens.length}
                </span>
                <button
                  type="button"
                  className="careerpilot-showcase-control"
                  aria-label="Show next CareerPilot screen"
                  onClick={() =>
                    setCareerPilotScreenIndex(
                      (index) =>
                        (index + 1) % careerPilotShowcaseScreens.length,
                    )
                  }
                >
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="careerpilot-showcase-control"
                  aria-label={
                    careerPilotSlideshowPaused
                      ? "Resume CareerPilot slideshow"
                      : "Pause CareerPilot slideshow"
                  }
                  aria-pressed={careerPilotSlideshowPaused}
                  onClick={() =>
                    setCareerPilotSlideshowPaused((paused) => !paused)
                  }
                >
                  <i
                    className={`fa-solid ${careerPilotSlideshowPaused ? "fa-play" : "fa-pause"}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              <div
                className="careerpilot-showcase-indicators"
                aria-label="Choose a CareerPilot screen"
              >
                {careerPilotShowcaseScreens.map((screen, index) => (
                  <button
                    type="button"
                    key={screen.id}
                    className={`careerpilot-showcase-indicator ${index === careerPilotScreenIndex ? "active" : ""}`}
                    aria-label={`Show ${screen.label} slide`}
                    aria-pressed={index === careerPilotScreenIndex}
                    onClick={() => setCareerPilotScreenIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="careerpilot-laptop-section"
          aria-labelledby="careerpilot-laptop-title"
        >
          <div className="careerpilot-laptop-shell">
            <header className="careerpilot-laptop-heading">
              <span className="careerpilot-showcase-badge">
                AI-Powered Career Platform
              </span>
              <h2 id="careerpilot-laptop-title">CareerPilot AI</h2>
              <p>
                Explore CareerPilot AI pages with these MacBook screenshots.
              </p>
            </header>

            <div className="careerpilot-laptop-frame">
              <div className="careerpilot-laptop-display">
                <div className="careerpilot-laptop-screen">
                  {careerPilotLaptopScreens[careerPilotLaptopScreenIndex].kind ===
                  "image" ? (
                    <img
                      key={careerPilotLaptopScreens[careerPilotLaptopScreenIndex].id}
                      src={careerPilotLaptopScreens[careerPilotLaptopScreenIndex].src}
                      alt={careerPilotLaptopScreens[careerPilotLaptopScreenIndex].alt}
                    />
                  ) : (
                    <iframe
                      key={careerPilotLaptopScreens[careerPilotLaptopScreenIndex].id}
                      src={careerPilotLaptopScreens[careerPilotLaptopScreenIndex].src}
                      title={`CareerPilot AI ${careerPilotLaptopScreens[careerPilotLaptopScreenIndex].label} page`}
                      loading="eager"
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  )}
                </div>
              </div>
              <div className="careerpilot-laptop-hinge" aria-hidden="true" />
              <div className="careerpilot-laptop-base" aria-hidden="true" />
            </div>

            <div
              className="careerpilot-laptop-controls"
              aria-label="CareerPilot AI website slideshow controls"
            >
              <button
                type="button"
                className="careerpilot-laptop-control"
                aria-label="Show previous CareerPilot page"
                onClick={() =>
                  setCareerPilotLaptopScreenIndex(
                    (index) =>
                      (index + careerPilotLaptopScreens.length - 1) %
                      careerPilotLaptopScreens.length,
                  )
                }
              >
                <i className="fa-solid fa-arrow-left" aria-hidden="true" />
              </button>
              <span className="careerpilot-laptop-current" aria-live="polite">
                {careerPilotLaptopScreens[careerPilotLaptopScreenIndex].label}
                {" · "}
                {careerPilotLaptopScreenIndex + 1} /{" "}
                {careerPilotLaptopScreens.length}
              </span>
              <button
                type="button"
                className="careerpilot-laptop-control"
                aria-label="Show next CareerPilot page"
                onClick={() =>
                  setCareerPilotLaptopScreenIndex(
                    (index) => (index + 1) % careerPilotLaptopScreens.length,
                  )
                }
              >
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="careerpilot-laptop-control"
                aria-label={
                  careerPilotLaptopSlideshowPaused
                    ? "Resume CareerPilot laptop slideshow"
                    : "Pause CareerPilot laptop slideshow"
                }
                aria-pressed={careerPilotLaptopSlideshowPaused}
                onClick={() =>
                  setCareerPilotLaptopSlideshowPaused((paused) => !paused)
                }
              >
                <i
                  className={`fa-solid ${careerPilotLaptopSlideshowPaused ? "fa-play" : "fa-pause"}`}
                  aria-hidden="true"
                />
              </button>
            </div>
            <div className="careerpilot-laptop-indicators" aria-label="Choose a CareerPilot page">
              {careerPilotLaptopScreens.map((screen, index) => (
                <button
                  type="button"
                  key={screen.id}
                  className={`careerpilot-laptop-indicator ${index === careerPilotLaptopScreenIndex ? "active" : ""}`}
                  aria-label={`Show ${screen.label} page`}
                  aria-pressed={index === careerPilotLaptopScreenIndex}
                  onClick={() => setCareerPilotLaptopScreenIndex(index)}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          style={{
            paddingTop: "96px",
            paddingBottom: "96px",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            background: "rgba(8, 12, 20, 1)",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "20%",
              left: 0,
              width: "360px",
              height: "360px",
              background: "rgba(99, 102, 241, 0.08)",
              borderRadius: "50%",
              filter: "blur(90px)",
              pointerEvents: "none",
              zIndex: 0,
            }}
          />

          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 24px",
              position: "relative",
              zIndex: 10,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <h2
                style={{
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "0.05em",
                  color: "#6366f1",
                  textTransform: "uppercase",
                  margin: "0 0 8px 0",
                }}
              >
                Portfolio
              </h2>
              <h3 className="portfolio-section-title"
                style={{
                  fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                  fontWeight: "bold",
                  color: "white",
                  margin: "0 0 18px 0",
                }}
              >
                Featured Projects
              </h3>
              <div
                style={{
                  width: "80px",
                  height: "4px",
                  background: "linear-gradient(to right, #6366f1, #06b6d4)",
                  borderRadius: "9999px",
                  margin: "0 auto",
                }}
              />
            </div>

            <div
              className="projects-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                gap: "32px",
              }}
            >
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="glass-card project-card"
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    background:
                      "linear-gradient(180deg, rgba(15, 23, 42, 0.96), rgba(15, 23, 42, 0.8))",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    boxShadow: "0 12px 28px rgba(15, 23, 42, 0.2)",
                    transition: "all 0.2s ease",
                    minHeight: "100%",
                  }}
                >
                  <div
                    className="project-card-image"
                    style={{
                      position: "relative",
                      height: "160px",
                      overflow: "hidden",
                      background: "#0f172a",
                    }}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.4s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = "scale(1.04)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = "scale(1)";
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top, rgba(11, 15, 25, 0.7), rgba(11, 15, 25, 0.12))",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "5px 8px",
                        borderRadius: "999px",
                        background: "rgba(99, 102, 241, 0.18)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        color: "#e2e8f0",
                        fontSize: "10px",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        fontWeight: 700,
                      }}
                    >
                      Featured
                    </span>
                  </div>

                  <div
                    className="project-card-content"
                    style={{
                      padding: "16px 16px 18px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      flex: 1,
                    }}
                  >
                    <span
                      className="project-card-category"
                      style={{
                        fontSize: "11px",
                        fontWeight: "700",
                        color: "#7dd3fc",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        lineHeight: 1.2,
                      }}
                    >
                      {project.category}
                    </span>

                    <h4
                      className="project-card-title"
                      style={{
                        fontSize: "18px",
                        fontWeight: "700",
                        color: "white",
                        margin: 0,
                        lineHeight: 1.3,
                      }}
                    >
                      {project.title}
                    </h4>

                    <p
                      className="project-card-description"
                      style={{
                        fontSize: "14px",
                        color: "#cbd5e1",
                        lineHeight: 1.55,
                        margin: 0,
                        flex: 1,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {project.description}
                    </p>

                    <div
                      className="project-card-tech"
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "6px",
                      }}
                    >
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            fontSize: "10px",
                            padding: "5px 8px",
                            background: "rgba(99, 102, 241, 0.08)",
                            border: "1px solid rgba(99, 102, 241, 0.18)",
                            borderRadius: "999px",
                            color: "#dbeafe",
                            fontWeight: 600,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className="project-card-actions"
                      style={{
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap",
                        marginTop: "2px",
                      }}
                    >
                      <a
                        className="project-card-action"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          flex: 1,
                          minWidth: "110px",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          padding: "10px 12px",
                          borderRadius: "10px",
                          background:
                            "linear-gradient(to right, #6366f1, #06b6d4)",
                          color: "white",
                          fontSize: "13px",
                          fontWeight: "700",
                          textDecoration: "none",
                          transition: "transform 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = "translateY(-1px)";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = "translateY(0)";
                        }}
                      >
                        <i className="fa-solid fa-arrow-up-right-from-square" />
                        {project.ctaLabel || "Live Demo"}
                      </a>

                      {project.githubUrl && (
                      <a
                        className="project-card-action"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          flex: 1,
                          minWidth: "110px",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          padding: "10px 12px",
                          borderRadius: "10px",
                          background: "rgba(255, 255, 255, 0.04)",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                          color: "#e2e8f0",
                          fontSize: "13px",
                          fontWeight: "700",
                          textDecoration: "none",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background =
                            "rgba(255, 255, 255, 0.08)";
                          e.target.style.transform = "translateY(-1px)";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background =
                            "rgba(255, 255, 255, 0.04)";
                          e.target.style.transform = "translateY(0)";
                        }}
                      >
                        <i className="fa-brands fa-github" />
                        GitHub
                      </a>
                      )}
                    </div>

                    {project.detailsUrl && (
                    <a
                      href={project.detailsUrl}
                      style={{
                        fontSize: "12px",
                        fontWeight: "700",
                        color: "#a5d6ff",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      View details <i className="fa-solid fa-arrow-right" />
                    </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="projects-footer-jump-wrap">
              <a className="projects-footer-jump" href="#portfolio-footer">
                More about me &amp; contact
                <i className="fa-solid fa-arrow-down" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section
          id="contact"
          style={{
            paddingTop: "96px",
            paddingBottom: "96px",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(99, 102, 241, 0.03) 100%)",
          }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 24px",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <h2
                style={{
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "0.05em",
                  color: "#6366f1",
                  textTransform: "uppercase",
                  margin: "0 0 8px 0",
                }}
              >
                Get in Touch
              </h2>
              <h3 className="portfolio-section-title"
                style={{
                  fontSize: "clamp(2rem, 5vw, 2.5rem)",
                  fontWeight: "bold",
                  color: "white",
                  margin: "0 0 24px 0",
                }}
              >
                Let's Work Together
              </h3>
              <div
                style={{
                  width: "80px",
                  height: "4px",
                  background: "linear-gradient(to right, #6366f1, #06b6d4)",
                  borderRadius: "9999px",
                  margin: "0 auto",
                }}
              />
            </div>

            <div
              className="contact-layout"
            >
              <div className="contact-form-card">
                <form
                  onSubmit={handleFormSubmit}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px",
                  }}
                >
                  {formMessage && (
                    <div
                      style={{
                        padding: "16px",
                        borderRadius: "12px",
                        background: formMessageType === "success" ? "rgba(16, 185, 129, 0.1)" : formMessageType === "pending" ? "rgba(56, 189, 248, 0.1)" : "rgba(248, 113, 113, 0.1)",
                        border: `1px solid ${formMessageType === "success" ? "rgba(16, 185, 129, 0.3)" : formMessageType === "pending" ? "rgba(56, 189, 248, 0.3)" : "rgba(248, 113, 113, 0.3)"}`,
                        color: formMessageType === "success" ? "#10b981" : formMessageType === "pending" ? "#7dd3fc" : "#fca5a5",
                        fontSize: "14px",
                        display: "flex",
                        gap: "8px",
                        alignItems: "center",
                      }}
                    >
                      <i className={`fa-solid ${formMessageType === "success" ? "fa-circle-check" : formMessageType === "pending" ? "fa-envelope" : "fa-circle-exclamation"}`} />
                      {formMessage}
                    </div>
                  )}

                  <div className="contact-form-fields">
                  <input
                    type="text"
                    name="_honey"
                    tabIndex="-1"
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ display: "none" }}
                  />
                  <div className="contact-field">
                    <label
                      htmlFor="contact-name"
                      className="contact-field-label"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="e.g. Alex Morgan"
                      autoComplete="name"
                      required
                      className="contact-field-input"
                    />
                  </div>

                  <div className="contact-field">
                    <label
                      htmlFor="contact-email"
                      className="contact-field-label"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      className="contact-field-input"
                    />
                  </div>

                  <div className="contact-field contact-field-message">
                    <label
                      htmlFor="contact-message"
                      className="contact-field-label"
                    >
                      What can I help with?
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="A short note about your project, goals, or timeline is plenty."
                      rows="4"
                      required
                      className="contact-field-input"
                      style={{ resize: "vertical", minHeight: "120px" }}
                    />
                  </div>
                  </div>

                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={isSubmitting}
                  >
                    <i
                      className="fa-solid fa-arrow-right"
                      style={{ marginRight: "8px" }}
                    />
                    {isSubmitting ? "Sending…" : "Send inquiry"}
                  </button>
                </form>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {[
                  {
                    icon: "fa-envelope",
                    label: "Email",
                    value: "manish25er@gmail.com",
                    link: "mailto:manish25er@gmail.com",
                  },
                  {
                    icon: "fa-phone",
                    label: "Phone",
                    value: "+91 70873 38600",
                    link: "tel:+917087338600",
                  },
                  {
                    icon: "fa-github",
                    label: "GitHub",
                    value: "github.com/manish25er-2003",
                    link: "https://github.com/manish25er-2003/",
                  },
                  {
                    icon: "fa-linkedin",
                    label: "LinkedIn",
                    value: "linkedin.com/in/manish-kumar",
                    link: "https://linkedin.com/in/manish-kumar",
                  },
                ].map((contact) => (
                  <a
                    key={contact.label}
                    href={contact.link}
                    aria-label={contact.label}
                    title={contact.label}
                    target={
                      contact.link.startsWith("http") ? "_blank" : "_self"
                    }
                    style={{
                      textDecoration: "none",
                      cursor: "pointer",
                      display: "block",
                    }}
                    rel={
                      contact.link.startsWith("http")
                        ? "noopener noreferrer"
                        : ""
                    }
                  >
                    <div
                      className="glass-card"
                      style={{
                        padding: "22px 20px",
                        borderRadius: "14px",
                        display: "flex",
                        gap: "14px",
                        alignItems: "center",
                        transition: "all 0.3s ease",
                        overflow: "visible",
                        position: "relative",
                        zIndex: 1,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor =
                          "rgba(99, 102, 241, 0.5)";
                        e.currentTarget.style.background =
                          "rgba(99, 102, 241, 0.08)";
                        e.currentTarget.style.transform = "translateX(4px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor =
                          "rgba(255, 255, 255, 0.08)";
                        e.currentTarget.style.background =
                          "rgba(255, 255, 255, 0.02)";
                        e.currentTarget.style.transform = "translateX(0)";
                      }}
                    >
                      <div
                        style={{
                          width: "48px",
                          height: "48px",
                          minWidth: "48px",
                          borderRadius: "10px",
                          background:
                            "linear-gradient(135deg, rgba(99, 102, 241, 0.18), rgba(6, 182, 212, 0.18))",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "20px",
                          color: "#e2e8f0",
                          flexShrink: 0,
                          border: "1px solid rgba(99, 102, 241, 0.25)",
                          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.04)",
                          position: "relative",
                          zIndex: 2,
                          overflow: "visible",
                        }}
                      >
                        <i
                          className={`fa-solid ${contact.icon}`}
                          style={{
                            display: "inline-block",
                            lineHeight: 1,
                            color: "#e2e8f0",
                            textShadow: "0 0 0 rgba(0,0,0,0)",
                          }}
                        />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p
                          style={{
                            fontSize: "12px",
                            color: "#94a3b8",
                            margin: 0,
                            textTransform: "uppercase",
                            fontWeight: "600",
                            letterSpacing: "0.05em",
                          }}
                        >
                          {contact.label}
                        </p>
                        <p
                          style={{
                            fontSize: "15px",
                            color: "white",
                            margin: "8px 0 0 0",
                            fontWeight: "600",
                            overflowWrap: "anywhere",
                            wordBreak: "break-word",
                          }}
                        >
                          {contact.value}
                        </p>
                      </div>
                      <i
                        className="fa-solid fa-arrow-right"
                        style={{
                          color: "#06b6d4",
                          fontSize: "14px",
                          flexShrink: 0,
                          marginTop: "4px",
                          display: "inline-block",
                          lineHeight: 1,
                        }}
                      />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="portfolio-footer" className="portfolio-footer">
        <div className="portfolio-footer__main">
          <div className="portfolio-footer__intro">
            <a className="portfolio-footer__brand" href="#home" aria-label="Manish Kumar, back to home">
              <span className="portfolio-footer__monogram" aria-hidden="true">MK</span>
              <span>Manish Kumar<small>Full-Stack Developer</small></span>
            </a>
            <p>Building reliable web applications and thoughtful AI-powered experiences for real-world problems.</p>
            <div className="portfolio-footer__socials">
              <a href="https://github.com/manish25er-2003/" target="_blank" rel="noreferrer" aria-label="GitHub">
                <i className="fa-brands fa-github" aria-hidden="true" />
              </a>
              <a href="https://linkedin.com/in/manish-kumar" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav className="portfolio-footer__column" aria-label="Footer sections">
            <h2>Explore</h2>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="portfolio-footer__column">
            <h2>What I work with</h2>
            <a href="#skills">PHP &amp; Laravel</a>
            <a href="#skills">React &amp; JavaScript</a>
            <a href="#skills">MySQL &amp; MongoDB</a>
            <a href="#ai-tools">AI tools &amp; integrations</a>
            <a href="#projects">Selected projects</a>
          </div>

          <div className="portfolio-footer__column portfolio-footer__contact">
            <h2>Get in touch</h2>
            <a href="mailto:manish25er@gmail.com"><i className="fa-regular fa-envelope" aria-hidden="true" />manish25er@gmail.com</a>
            <a href="tel:+917087338600"><i className="fa-solid fa-phone" aria-hidden="true" />+91 70873 38600</a>
            <a href="#contact" className="portfolio-footer__contact-link">Let’s talk about your project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="portfolio-footer__bottom">
          <span>© {new Date().getFullYear()} Manish Kumar · Full-Stack Developer &amp; AI Solutions Engineer</span>
          <a href="#home" aria-label="Back to top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
