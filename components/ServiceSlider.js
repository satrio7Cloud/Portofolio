import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import {
  RxDesktop,
  RxPencil2,
  RxRocket,
  RxArrowTopRight,
  RxAccessibility,
  RxCross2,
} from "react-icons/rx";
import { HiArrowRight } from "react-icons/hi2";
import { FreeMode, Pagination } from "swiper/modules";
import { AnimatePresence, motion } from "framer-motion";

export const serviceData = [
  {
    icon: <RxPencil2 />,
    title: "System Design",
    description:
      "Design scalable backend architectures and microservices with modularity, performance, and maintainability in mind.",
    tags: ["Microservices", "Clean Architecture", "High Availability", "REST / gRPC"],
  },
  {
    icon: <RxDesktop />,
    title: "Web App Development",
    description:
      "Develop RESTful APIs and full-stack web apps using Go, .NET, Spring Boot, Laravel, Node.js, React, and Angular.",
    tags: ["Go", ".NET", "Spring Boot", "Laravel", "Node.js", "React", "Angular"],
  },
  {
    icon: <RxRocket />,
    title: "Performance & Security",
    description:
      "Optimize SQL queries and stored procedures, add caching, and secure systems with JWT authentication and RBAC.",
    tags: ["SQL Tuning", "Stored Procedures", "Caching", "JWT", "RBAC"],
  },
  {
    icon: <RxAccessibility />,
    title: "Integration & Automation",
    description:
      "Integrate external APIs, object storage like MinIO, and event streaming with Apache Kafka across services.",
    tags: ["Apache Kafka", "MinIO", "3rd-Party APIs", "Event-Driven"],
  },
];

const ServiceSlider = () => {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    if (!selectedService) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedService(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedService]);

  const modalContent = (
    <AnimatePresence>
      {selectedService && (
        <motion.div
          key="service-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <motion.div
            key="service-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-t-3xl border border-white/15 bg-primary/95 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-[0_24px_64px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:rounded-3xl sm:p-7"
          >
            {/* Mobile drag handle indicator */}
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20 sm:hidden" />

            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/15 text-2xl text-accent">
                  {selectedService.icon}
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Service Details
                  </span>
                  <h3
                    id="service-modal-title"
                    className="text-lg font-semibold text-white sm:text-xl"
                  >
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg text-white/70 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <RxCross2 />
              </button>
            </div>

            {/* Full Description */}
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-[15px]">
              {selectedService.description}
            </p>

            {/* Related Stack & Focus */}
            <div className="mt-5">
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
                Key Focus &amp; Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedService.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/75 transition hover:bg-white/10 hover:text-white sm:text-sm"
              >
                Close
              </button>
              <Link
                href="/contact"
                onClick={() => setSelectedService(null)}
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(241,48,36,0.35)] transition hover:bg-red-500 sm:text-sm"
              >
                Discuss This Service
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
            slidesPerView: 1.12,
            spaceBetween: 14,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 16,
          },
          960: {
            slidesPerView: 3,
            spaceBetween: 18,
          },
        }}
        freeMode={true}
        pagination={{
          clickable: true,
        }}
        modules={[FreeMode, Pagination]}
        className="h-[275px] sm:h-[330px]"
      >
        {serviceData.map((item, index) => {
          return (
            <SwiperSlide key={index}>
              <button
                type="button"
                onClick={() => setSelectedService(item)}
                aria-label={`View details for ${item.title}`}
                className="group flex h-[230px] w-full sm:h-[285px] cursor-pointer flex-col justify-between rounded-2xl border border-white/15 bg-[rgba(65,47,123,0.18)] p-6 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-[rgba(89,65,169,0.22)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 sm:p-7"
              >
                {/* top row: icon badge + arrow */}
                <div className="flex w-full items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-2xl text-accent transition-transform duration-300 group-hover:scale-105">
                    {item.icon}
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-white/70 transition-all duration-300 group-hover:rotate-45 group-hover:border-accent/40 group-hover:bg-accent/15 group-hover:text-accent">
                    <RxArrowTopRight />
                  </div>
                </div>

                {/* title & desc */}
                <div className="mt-4">
                  <h3 className="mb-2 text-base font-semibold tracking-wide text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-white/70 line-clamp-3 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </button>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {typeof document !== "undefined"
        ? createPortal(modalContent, document.body)
        : null}
    </>
  );
};

export default ServiceSlider;
