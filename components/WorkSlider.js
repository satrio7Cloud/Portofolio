import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { FreeMode, Pagination } from "swiper/modules";
import { AnimatePresence, motion } from "framer-motion";
import {
  RxArrowTopRight,
  RxCross2,
  RxLockClosed,
  RxCheckCircled,
} from "react-icons/rx";
import { HiArrowRight } from "react-icons/hi2";
import { FaLandmark, FaGraduationCap } from "react-icons/fa";

export const workProjects = [
  {
    title: "ATM Reconciliation System",
    category: "Banking · Backend",
    period: "Banking Project",
    confidential: true,
    statusLabel: "NDA / Enterprise",
    summary:
      "RESTful APIs for On-Us & Off-Us ATM reconciliation with Maker–Checker–Signer workflows and export reporting.",
    coverIcon: <FaLandmark />,
    coverGradient: "from-[#2a1228] via-[#1b1635] to-[#131424]",
    coverAccent: "bg-accent/25",
    coverTags: ["On-Us / Off-Us", "Maker–Checker–Signer"],
    stack: ["Go", "ReactJS", "SQL Server", "MinIO", "Bamboo", "Rancher"],
    highlights: [
      "Developed RESTful APIs for ATM Reconciliation (On-Us & Off-Us) using Go.",
      "Built Manual Resolution workflows (Maker, Checker, Signer) and enhanced reporting APIs with summary, pagination, export queue, and downloads.",
      "Collaborated with cross-functional teams to gather requirements, design solutions, and ensure timely delivery of high-quality software.",
    ],
  },
  {
    title: "Al-Izhar School Information System",
    category: "EdTech · LMS",
    period: "Apr 2025 – Aug 2025",
    confidential: true,
    statusLabel: "Private / Client",
    summary:
      "LMS enhancement for SD, SMP, and SMA levels with academic modules (Silabus, RPP, DTKDB) and multi-role RBAC.",
    coverIcon: <FaGraduationCap />,
    coverGradient: "from-[#14253e] via-[#171b36] to-[#131424]",
    coverAccent: "bg-blue-500/25",
    coverTags: ["Silabus · RPP · DTKDB", "Multi-Role RBAC"],
    stack: [".NET", "React", "SQL Server", "MinIO", "JWT"],
    highlights: [
      "Maintained and enhanced an LMS for elementary, junior high, and senior high school levels.",
      "Designed new academic modules (Silabus, RPP, DTKDB) and implemented RBAC for admin, teacher, student, and alumni roles.",
      "Developed RESTful APIs with .NET, integrated React frontend, and optimized multi-table SQL Server queries.",
    ],
  },
  {
    title: "Carik Mandiri — DKI Jakarta",
    category: "GovTech · Microservices",
    period: "Sep 2023 – Feb 2025",
    confidential: false,
    statusLabel: "Government Platform",
    image: "/photoss-1.png",
    summary:
      "Citizen digital platform for family data submission with real-time NIK/DTKS validation and Kafka event streaming.",
    stack: ["React", "Golang", "Spring Boot", "PostgreSQL", "Kafka"],
    highlights: [
      "Built a digital platform for Jakarta citizens to submit and update family data.",
      "Developed Golang microservices for real-time NIK/DTKS validation and Spring Boot services for authentication & analytics.",
      "Designed PostgreSQL schemas for large-scale demographic data and integrated Apache Kafka for event-driven architecture.",
    ],
  },
  {
    title: "Cooperative Management System",
    category: "FinTech · Web App",
    period: "Jul 2022 – Aug 2023",
    confidential: false,
    statusLabel: "Production",
    image: "/photoss-2.png",
    summary:
      "Savings, loans, and ledger reporting system with RBAC dashboards and ~25% faster financial queries.",
    stack: ["Laravel", "Angular", "PostgreSQL", "Postman"],
    highlights: [
      "Developed Laravel APIs to manage savings, loans, and contributions with monthly/yearly ledger reports and PDF export.",
      "Implemented RBAC for admin, staff, and members and created an interactive Angular UI for balance tracking & loan submission.",
      "Optimized PostgreSQL queries, improving financial transaction performance by ~25%.",
    ],
  },
  {
    title: "School Payment Tracker",
    category: "EdTech · Payments",
    period: "Jul 2021 – Jun 2022",
    confidential: false,
    statusLabel: "Production",
    image: "/photoss-3.png",
    summary:
      "Invoice and student payment tracking platform with JWT-secured dashboards, Chart.js analytics, and Docker.",
    stack: ["React", "Express.js", "PostgreSQL", "JWT", "Chart.js", "Docker"],
    highlights: [
      "Built a school payment tracking system to manage student invoices.",
      "Developed Express.js REST APIs for registration, invoice generation, and reporting with JWT-secured multi-role dashboards.",
      "Added payment analytics with Chart.js and containerized the app with Docker.",
    ],
  },
  {
    title: "Smart Attendance System",
    category: "HRIS · Computer Vision",
    period: "Apr 2020 – May 2021",
    confidential: false,
    statusLabel: "Production",
    image: "/photoss-4.png",
    summary:
      "Face recognition attendance app with geolocation validation, real-time Socket.IO status tracking, and Docker.",
    stack: ["React.js", "Laravel", "PostgreSQL", "JWT", "Socket.IO", "OpenCV"],
    highlights: [
      "Built an attendance system with face recognition (OpenCV) and geolocation validation.",
      "Developed Laravel APIs for attendance logging, shift scheduling, and user management.",
      "Implemented real-time status tracking with Socket.IO and deployed with Docker.",
    ],
  },
];

const WorkSlider = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const renderCover = (project, isModal = false) => {
    if (project.image) {
      return (
        <div
          className={`relative w-full overflow-hidden bg-primary/80 ${
            isModal ? "h-[180px] sm:h-[220px] rounded-2xl" : "h-[132px] sm:h-[148px]"
          }`}
        >
          <Image
            src={project.image}
            fill
            sizes={isModal ? "(max-width: 640px) 100vw, 512px" : "(max-width: 640px) 90vw, 380px"}
            alt={project.title}
            className={`object-cover transition-transform duration-500 ${
              isModal ? "" : "group-hover:scale-105"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span className="rounded-full border border-white/15 bg-primary/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md">
              {project.category}
            </span>
          </div>
        </div>
      );
    }

    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br p-3.5 ${
          project.coverGradient
        } ${
          isModal ? "h-[160px] sm:h-[190px] rounded-2xl border border-white/10" : "h-[132px] sm:h-[148px]"
        }`}
      >
        {/* Subtle decorative aura */}
        <div
          className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full blur-[45px] ${project.coverAccent}`}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:14px_14px] opacity-35" />

        {/* Top badges */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-sm">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-accent/35 bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-red-100 backdrop-blur-sm">
            <RxLockClosed className="text-[11px]" />
            {project.statusLabel}
          </span>
        </div>

        {/* Center icon + architecture tags */}
        <div className="relative z-10 flex items-end justify-between gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-xl text-accent backdrop-blur-md">
            {project.coverIcon}
          </div>
          <div className="flex flex-wrap justify-end gap-1">
            {project.coverTags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-black/35 px-2 py-0.5 text-[10px] font-medium text-white/75 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const modalContent = (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          key="work-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <motion.div
            key="work-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-white/15 bg-primary/95 p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-[0_24px_64px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:rounded-3xl sm:p-6"
          >
            {/* Mobile drag handle */}
            <div className="mx-auto mb-3.5 h-1 w-10 rounded-full bg-white/20 sm:hidden" />

            {/* Header with close */}
            <div className="mb-3.5 flex items-start justify-between gap-3">
              <div>
                <div className="mb-1 flex flex-wrap items-center gap-2 text-[11px] font-medium text-white/55">
                  <span>{selectedProject.period}</span>
                  <span>•</span>
                  <span className="text-accent">{selectedProject.statusLabel}</span>
                </div>
                <h3
                  id="work-modal-title"
                  className="text-lg font-semibold leading-snug text-white sm:text-xl"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg text-white/70 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <RxCross2 />
              </button>
            </div>

            {/* Cover preview */}
            {renderCover(selectedProject, true)}

            {/* Overview */}
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              {selectedProject.summary}
            </p>

            {/* Key Contributions */}
            <div className="mt-4">
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
                Key Contributions
              </span>
              <ul className="space-y-2">
                {selectedProject.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/75"
                  >
                    <RxCheckCircled className="mt-0.5 shrink-0 text-sm text-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Stack */}
            <div className="mt-4">
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
                Tech Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-5 flex items-center justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/75 transition hover:bg-white/10 hover:text-white sm:text-sm"
              >
                Close
              </button>
              <Link
                href="/contact"
                onClick={() => setSelectedProject(null)}
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(241,48,36,0.35)] transition hover:bg-red-500 sm:text-sm"
              >
                Discuss Similar Project
                <HiArrowRight className="text-sm transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <Swiper
        breakpoints={{
          320: {
            slidesPerView: 1.1,
            spaceBetween: 14,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 16,
          },
          960: {
            slidesPerView: 2,
            spaceBetween: 18,
          },
        }}
        freeMode={true}
        pagination={{
          clickable: true,
        }}
        modules={[FreeMode, Pagination]}
        className="h-[340px] sm:h-[365px]"
      >
        {workProjects.map((project, index) => (
          <SwiperSlide key={index}>
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-label={`View details for ${project.title}`}
              className="group flex h-[296px] sm:h-[318px] w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/15 bg-[rgba(65,47,123,0.16)] text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-[rgba(89,65,169,0.2)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            >
              {/* Cover */}
              {renderCover(project)}

              {/* Content */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-white/50">
                      {project.period}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-white/70 transition-all duration-300 group-hover:rotate-45 group-hover:border-accent/40 group-hover:bg-accent/15 group-hover:text-accent">
                      <RxArrowTopRight />
                    </span>
                  </div>
                  <h3 className="mb-1.5 text-[15px] font-semibold leading-snug text-white line-clamp-1 sm:text-base">
                    {project.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-white/65 line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                {/* Stack pills */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-medium text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 3 && (
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-white/55">
                      +{project.stack.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      {typeof document !== "undefined"
        ? createPortal(modalContent, document.body)
        : null}
    </>
  );
};

export default WorkSlider;
