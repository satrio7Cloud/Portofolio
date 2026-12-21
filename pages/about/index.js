import React, { useState } from "react";
import Link from "next/link";
import {
  FaJs,
  FaReact,
  FaNodeJs,
  FaJava,
  FaPhp,
  FaAngular,
  FaDocker,
  FaProjectDiagram,
  FaLaptopCode,
  FaDatabase,
  FaGitAlt,
  FaLock,
  FaUserShield,
  FaNetworkWired,
  FaLandmark,
  FaUniversity,
  FaMapMarkerAlt,
  FaEnvelope,
  FaDownload,
  FaGraduationCap,
  FaAward,
  FaBullseye,
} from "react-icons/fa";
import {
  SiGo,
  SiTypescript,
  SiSharp,
  SiDotnet,
  SiSpringboot,
  SiLaravel,
  SiExpress,
  SiNestjs,
  SiFlutter,
  SiFirebase,
  SiPostgresql,
  SiPostman,
  SiInsomnia,
  SiApachekafka,
  SiUbuntu,
  SiSocketdotio,
  SiChartdotjs,
  SiMinio,
} from "react-icons/si";
import { HiArrowRight } from "react-icons/hi2";
import { motion } from "framer-motion";

// components
import Circles from "../../components/Circles";
import Bulb from "../../components/Bulb";

// framer motion variants
import { fadeIn } from "../../variants";

// counter
import CountUp from "react-countup";

//  about data (aligned with Satrio's resume)
export const aboutData = [
  {
    title: "skills",
    info: [
      {
        title: "Programming Languages",
        items: [
          { name: "Go", icon: <SiGo /> },
          { name: "PHP", icon: <FaPhp /> },
          { name: "Java", icon: <FaJava /> },
          { name: "JavaScript", icon: <FaJs /> },
          { name: "TypeScript", icon: <SiTypescript /> },
          { name: "C#", icon: <SiSharp /> },
        ],
      },
      {
        title: "Backend",
        items: [
          { name: ".NET", icon: <SiDotnet /> },
          { name: "Spring Boot", icon: <SiSpringboot /> },
          { name: "Laravel", icon: <SiLaravel /> },
          { name: "Express.js", icon: <SiExpress /> },
          { name: "NestJS", icon: <SiNestjs /> },
          { name: "Node.js", icon: <FaNodeJs /> },
        ],
      },
      {
        title: "Frontend",
        items: [
          { name: "React.js", icon: <FaReact /> },
          { name: "Angular", icon: <FaAngular /> },
        ],
      },
      {
        title: "Mobile Development",
        items: [{ name: "Flutter", icon: <SiFlutter /> }],
      },
      {
        title: "Databases",
        items: [
          { name: "PostgreSQL", icon: <SiPostgresql /> },
          { name: "Oracle", icon: <FaDatabase /> },
          { name: "Firebase", icon: <SiFirebase /> },
          { name: "SQL", icon: <FaDatabase /> },
          { name: "NoSQL", icon: <FaDatabase /> },
        ],
      },
      {
        title: "DevOps & Tools",
        items: [
          { name: "Docker", icon: <FaDocker /> },
          { name: "Git", icon: <FaGitAlt /> },
          { name: "Postman", icon: <SiPostman /> },
          { name: "Insomnia", icon: <SiInsomnia /> },
          { name: "Apache Kafka", icon: <SiApachekafka /> },
          { name: "Ubuntu / Linux", icon: <SiUbuntu /> },
        ],
      },
      {
        title: "Authentication & Architecture",
        items: [
          { name: "RESTful API", icon: <FaNetworkWired /> },
          { name: "Microservices", icon: <FaProjectDiagram /> },
          { name: "JWT", icon: <FaLock /> },
          { name: "RBAC", icon: <FaUserShield /> },
          { name: "Socket.IO", icon: <SiSocketdotio /> },
          { name: "Chart.js", icon: <SiChartdotjs /> },
          { name: "MinIO", icon: <SiMinio /> },
        ],
      },
    ],
  },
  {
    title: "experience",
    info: [
      {
        title:
          "Backend Engineer - PT Bank Rakyat Indonesia, Tbk (Project: Reconciliation)",
        stage: "Feb 2026 - Aug 2025",
        icon: <FaLandmark />,
        stack: ["Go", "ReactJS", "SQL Server", "MinIO", "Bamboo", "Rancher"],
        highlights: [
          "Developed RESTful APIs for ATM Reconciliation (On-Us & Off-Us) using Go.",
          "Built Manual Resolution workflows (Maker, Checker, Signer) and enhanced reporting APIs with summary, pagination, export queue, and downloads.",
          "Collaborate with cross-functional teams to gather requirements, design solutions, and ensure timely delivery of high-quality software."
        ],
      },
      {
        title:
          "Software Engineer - PT Iota Cipta Indonesia (Project: Al-Izhar School Information System)",
        stage: "Apr 2025 - Aug 2025",
        icon: <FaLaptopCode />,
        stack: [".NET", "React", "SQL Server", "MinIO", "JWT"],
        highlights: [
          "Maintained and enhanced an LMS for elementary, junior high, and senior high school levels.",
          "Designed new academic modules (Silabus, RPP, DTKDB) and implemented RBAC for admin, teacher, student, and alumni roles.",
          "Developed RESTful APIs with .NET, integrated React frontend, and optimized multi-table SQL Server queries.",
        ],
      },
      {
        title:
          "Software Engineer - Dinas PPAPP Provinsi DKI Jakarta (Project: Carik Mandiri)",
        stage: "Sep 2023 - Feb 2025",
        icon: <FaUniversity />,
        stack: ["React", "Golang", "Spring Boot", "PostgreSQL", "Kafka"],
        highlights: [
          "Built a digital platform for Jakarta citizens to submit and update family data.",
          "Developed Golang microservices for real-time NIK/DTKS validation and Spring Boot services for authentication & analytics.",
          "Designed PostgreSQL schemas for large-scale demographic data and integrated Apache Kafka for event-driven architecture.",
        ],
      },
      {
        title:
          "Software Engineer - PT Mitra Sejahtera Digital / Inovasi Digital Nusantara (Project: Cooperative Management System)",
        stage: "Jul 2022 - Aug 2023",
        icon: <FaLaptopCode />,
        stack: ["Laravel", "Angular", "PostgreSQL", "Postman"],
        highlights: [
          "Developed Laravel APIs to manage savings, loans, and contributions with monthly/yearly ledger reports and PDF export.",
          "Implemented RBAC for admin, staff, and members and created an interactive Angular UI for balance tracking & loan submission.",
          "Optimized PostgreSQL queries, improving financial transaction performance by ~25%.",
        ],
      },
      {
        title:
          "Software Engineer - PT Solusi Edukasi Digital / EduTech Nusantara (Project: School Payment Tracker)",
        stage: "Jul 2021 - Jun 2022",
        icon: <FaLaptopCode />,
        stack: ["React", "Express.js", "PostgreSQL", "JWT", "Chart.js", "Docker"],
        highlights: [
          "Built a school payment tracking system to manage student invoices.",
          "Developed Express.js REST APIs for registration, invoice generation, and reporting with JWT-secured multi-role dashboards.",
          "Added payment analytics with Chart.js and containerized the app with Docker.",
        ],
      },
      {
        title:
          "Software Engineer - PT Karya Digital Mandiri / HRIS Tech Solutions (Project: Smart Attendance System)",
        stage: "Apr 2020 - May 2021",
        icon: <FaLaptopCode />,
        stack: ["React.js", "Laravel", "PostgreSQL", "JWT", "Socket.IO", "OpenCV"],
        highlights: [
          "Built an attendance system with face recognition (OpenCV) and geolocation validation.",
          "Developed Laravel APIs for attendance logging, shift scheduling, and user management.",
          "Implemented real-time status tracking with Socket.IO and deployed with Docker.",
        ],
      },
    ],
  },
  {
    title: "Education",
    info: [
      {
        title: "STMIK Jakarta STI&K",
        subtitle: "Bachelor in Information System (Undergraduate)",
        stage: "2021 - 2025",
      },
    ],
  },
  {
    title: "credentials",
    info: [
      {
        title: "Programmer – Disnakerja",
        stage: "Depok, Indonesia",
      },
      {
        title: "Edspert.id",
        stage: "Yogyakarta, Indonesia",
      },
      {
        title: "Create Station",
        stage: "Jakarta, Indonesia",
      },
    ],
  },
  {
    title: "Vision and Goals",
    info: [
      {
        title: "Innovative Problem Solving",
        stage:
          "Drive positive change through technology by building scalable and high-performance systems that solve real-world problems.",
      },
      {
        title: "Delivering Impactful Solutions",
        stage:
          "Develop high-quality digital products and services that empower clients and institutions to achieve their operational and strategic goals.",
      },
    ],
  },
];

const stats = [
  { end: 6, suffix: "+", label: "Years Experience" },
  { end: aboutData[1].info.length, suffix: "", label: "Companies" },
  { end: aboutData[0].info.length, suffix: "", label: "Skill Areas" },
];

const panelMeta = {
  skills: {
    title: "Skills & Technologies",
    subtitle: "Tools and stacks I use to build reliable backend systems.",
  },
  experience: {
    title: "Work Experience",
    subtitle: "Roles, projects, and impact across engineering teams.",
  },
  Education: {
    title: "Education",
    subtitle: "Academic background.",
  },
  credentials: {
    title: "Certifications",
    subtitle: "Programs and certifications I have completed.",
  },
  "Vision and Goals": {
    title: "Vision & Goals",
    subtitle: "What drives me as an engineer.",
  },
};

const About = () => {
  const [index, setIndex] = useState(0);
  const activeTab = aboutData[index];
  const meta = panelMeta[activeTab.title] || {};

  const renderInfo = () => {
    // skills → labeled icon chips grouped per category
    if (activeTab.title === "skills") {
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {activeTab.info.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 transition-colors duration-300 hover:border-accent/25 sm:p-4"
            >
              <div className="mb-2.5 text-[13px] font-semibold text-white">
                {item.title}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.items.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-white/85 transition-colors duration-300 hover:border-accent/40 hover:bg-accent/10"
                  >
                    <span className="text-sm text-accent">{skill.icon}</span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    // experience → vertical timeline with highlights + tech stack
    if (activeTab.title === "experience") {
      return activeTab.info.map((item, i) => {
        const [role, rest] = item.title.split(" - ");
        return (
          <div key={i} className="relative flex gap-3 sm:gap-4">
            {i < activeTab.info.length - 1 && (
              <span className="absolute left-[17px] top-10 -bottom-4 w-px bg-gradient-to-b from-accent/40 to-white/5" />
            )}
            <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-sm text-accent">
              {item.icon}
            </div>
            <div className="min-w-0 flex-1 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 transition-colors duration-300 hover:border-accent/25 sm:p-4">
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold leading-snug text-white sm:text-sm">
                    {role}
                  </div>
                  {rest && (
                    <div className="mt-0.5 text-[11px] leading-snug text-white/55 sm:text-xs">
                      {rest}
                    </div>
                  )}
                </div>
                <span className="w-fit shrink-0 rounded-full border border-accent/20 bg-accent/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-accent">
                  {item.stage}
                </span>
              </div>
              {item.highlights && (
                <ul className="mt-2.5 space-y-1.5">
                  {item.highlights.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="flex gap-2 text-[11px] leading-relaxed text-white/55 sm:text-xs"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
              {item.stack && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/5 bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-white/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      });
    }

    // education → single rich card
    if (activeTab.title === "Education") {
      return activeTab.info.map((item, i) => (
        <div
          key={i}
          className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 sm:gap-4"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-base text-accent">
            <FaGraduationCap />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold leading-snug text-white">
              {item.title}
            </div>
            {item.subtitle && (
              <div className="mt-0.5 text-xs leading-snug text-white/55">
                {item.subtitle}
              </div>
            )}
            {item.stage && (
              <span className="mt-2 inline-block rounded-full border border-accent/20 bg-accent/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-accent">
                {item.stage}
              </span>
            )}
          </div>
        </div>
      ));
    }

    // credentials → grid of certification cards
    if (activeTab.title === "credentials") {
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {activeTab.info.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 transition-colors duration-300 hover:border-accent/25"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-sm text-accent">
                <FaAward />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold leading-snug text-white">
                  {item.title}
                </div>
                {item.stage && (
                  <div className="mt-1 text-[11px] text-white/50">
                    {item.stage}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    }

    // vision & goals → two-column cards
    return (
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {activeTab.info.map((item, i) => (
          <div
            key={i}
            className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 transition-colors duration-300 hover:border-accent/25 sm:gap-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-sm text-accent">
              <FaBullseye />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-semibold leading-snug text-white">
                {item.title}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-white/55">
                {item.stage}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="h-full overflow-hidden bg-primary/30 pt-[80px] sm:pt-[104px] xl:pt-[120px]">
      {/* ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-[100px]" />
        <div className="absolute top-1/2 -left-32 h-72 w-72 rounded-full bg-purple-500/10 blur-[110px]" />
      </div>

      {/* scroll area starts below the header, like content on other pages */}
      <div className="h-full overflow-y-auto overflow-x-hidden no-scrollbar">
      <div className="relative z-20 container mx-auto px-5 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-4 sm:px-8 sm:pt-5 xl:px-10 xl:pb-24 xl:pt-6 xl:pr-28">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-10">
          {/* left — profile / summary */}
          <motion.div
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="w-full xl:sticky xl:top-[120px] xl:w-[42%] xl:shrink-0"
          >
            {/* eyebrow */}
            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm sm:text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
              About Me
            </span>

            <h2 className="text-left text-[28px] leading-[1.2] sm:text-[36px] md:text-[44px] xl:text-[50px] xl:leading-[1.15] font-semibold tracking-tight mb-4">
              Hey, I&apos;m a{" "}
              <span className="text-accent">Software Engineer</span> building
              scalable, high-performance backend systems.
            </h2>

            <p className="mb-5 max-w-[540px] text-left text-[13.5px] leading-relaxed text-white/65 sm:text-[15px]">
              I&apos;m Satrio Prio Cahyo Utomo, a software developer with
              expertise in backend development. Experienced in designing and
              implementing robust APIs, database optimization, and system
              architecture. Passionate about solving complex problems and
              continuously improving system efficiency.
            </p>

            {/* meta chips */}
            <div className="mb-5 flex flex-wrap items-center gap-2 text-[11px] text-white/60 sm:text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-sm">
                <FaMapMarkerAlt className="text-accent" />
                Depok, Indonesia
              </span>
              <a
                href="mailto:satriomozza@gmail.com"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-sm transition-colors hover:border-accent/40 hover:text-white"
              >
                <FaEnvelope className="text-accent" />
                satriomozza@gmail.com
              </a>
            </div>

            {/* CTA */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <a
                href="/satrio-cv.pdf"
                download
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[13px] font-semibold text-white shadow-lg shadow-accent/25 transition active:scale-95"
              >
                <FaDownload className="text-sm" />
                Download CV
              </a>
              <Link
                href="/contact"
                className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-[13px] font-semibold text-white backdrop-blur-sm transition active:scale-95"
              >
                Let&apos;s Connect
                <HiArrowRight className="text-base text-accent transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* stats */}
            <div className="grid w-full grid-cols-3 gap-2.5 sm:gap-3 xl:max-w-md">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-primary/50 px-3 py-3 text-left backdrop-blur-md transition-colors duration-300 hover:border-accent/30 sm:px-4 sm:py-4"
                >
                  <div className="mb-0.5 text-xl font-extrabold text-accent sm:text-2xl xl:text-3xl">
                    <CountUp start={0} end={stat.end} duration={3} />
                    {stat.suffix}
                  </div>
                  <div className="text-[10px] uppercase leading-tight tracking-wider text-white/50 sm:text-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* right — tabs + panel */}
          <motion.div
            variants={fadeIn("left", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="min-w-0 w-full xl:flex-1"
          >
            {/* pill tabs */}
            <div className="no-scrollbar -mx-5 mb-4 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 xl:mb-5">
              {aboutData.map((item, itemIndex) => {
                const isActive = index === itemIndex;
                return (
                  <button
                    type="button"
                    key={itemIndex}
                    onClick={() => setIndex(itemIndex)}
                    className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-[12px] font-medium capitalize transition-all duration-300 xl:text-[13px] ${
                      isActive
                        ? "border-accent/50 bg-accent text-white shadow-lg shadow-accent/20"
                        : "border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>

            {/* info panel */}
            <div className="w-full rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/20 backdrop-blur-md sm:p-6 xl:p-7">
              {/* panel header */}

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="flex flex-col gap-3 xl:gap-4"
              >
                {renderInfo()}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      </div>

      {/* decorative images — same setup as Services/Work: positioned relative
          to the layout .page (fixed in viewport corners, unaffected by scroll) */}
      <Circles />
      <Bulb />
    </div>
  );
};

export default About;
