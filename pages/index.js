// icons
import { HiArrowRight } from "react-icons/hi2";

// components
import ParticleContainer from "../components/ParticlesContainer";
import ProjectsBtn from "../components/ProjectsBtn";
import Avatar from "../components/Avatar";
import Socials from "../components/Socials";

// next link
import Link from "next/link";

// framer motion
import { motion } from "framer-motion";

// variants
import { fadeIn } from "../variants";

const Home = () => {
  return (
    <div className="bg-primary/60 h-full relative overflow-hidden">
      {/* text (above the full-page particle layer on mobile/tablet) */}
      <div className="relative z-10 xl:static w-full h-full bg-gradient-to-r from-primary/20 via-black/30 to-black/10">
        <div className="container mx-auto flex min-h-full flex-col justify-start px-5 pb-28 pt-[104px] text-left sm:px-8 sm:pt-[118px] md:justify-center md:pb-28 md:pt-28 lg:pt-32 xl:justify-center xl:px-[15px] xl:pr-20 xl:pt-28 xl:pb-0">
          {/* eyebrow badge pill (mobile/tablet/desktop) */}
          <motion.p
            variants={fadeIn("left", 0.1)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm sm:mb-5 sm:text-xs xl:mb-5"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent animate-pulse" />
            Backend Engineer | Software Engineer
          </motion.p>

          {/* title */}
          <motion.h1
            variants={fadeIn("down", 0.1)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h1 mb-3 sm:mb-4 xl:mb-6"
          >
            Building Scalable <br className="xl:hidden" />
            Systems <br className="hidden xl:block" />
            Into <br className="xl:hidden" />
            <span className="text-accent">Digital Future</span>
          </motion.h1>

          {/* subtitle (desktop) */}
          <motion.p
            variants={fadeIn("down", 0.1)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="hidden xl:block max-w-xl mx-0 mb-10 text-base leading-relaxed text-white/75"
          >
            Hi, I’m Satrio, a Software Engineer specializing in backend
            development. I design robust APIs, optimize databases, and build
            scalable, high-performance systems that hold up in production.
          </motion.p>

          {/* subtitle (mobile/tablet only, concise copy) */}
          <motion.p
            variants={fadeIn("right", 0.15)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-md text-[14px] leading-relaxed text-white/75 sm:text-base md:max-w-lg xl:hidden"
          >
            Hi, I’m Satrio, a backend-focused Software Engineer building
            scalable APIs, fast databases, and reliable systems.
          </motion.p>

          {/* socials (phones only; md+ shows Socials in Header) */}
          <motion.div
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mt-5 md:hidden"
          >
            <Socials circular className="flex-wrap" />
          </motion.div>

          {/* actions + tech stack pills (mobile/tablet only) */}
          <motion.div
            variants={fadeIn("left", 0.25)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="relative z-10 mt-5 sm:mt-6 xl:hidden"
          >
            <div className="flex flex-col gap-3 sm:gap-4">
              {/* Baris 1: MY PROJECTS + Experience */}
              <div className="flex items-center gap-3.5 sm:gap-5">
                <div className="shrink-0">
                  <ProjectsBtn small />
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-[12px] font-semibold text-white backdrop-blur-sm transition hover:border-accent/60 hover:bg-white/15 active:scale-95 sm:px-5 sm:py-3 sm:text-sm"
                >
                  Experience
                  <HiArrowRight className="text-sm text-accent sm:text-base" />
                </Link>
              </div>

              {/* Baris 2: core stack pills */}
              <motion.div
                variants={fadeIn("right", 0.3)}
                className="mt-1 flex max-w-[235px] flex-wrap gap-1.5 sm:max-w-[340px] sm:gap-2 md:max-w-[440px] lg:max-w-[500px]"
              >
                {[
                  "Go",
                  "SQL Server",
                  "PostgreSQL",
                  ".NET",
                  "Spring Boot",
                  "Kafka",
                  "Docker",
                  "React",
                ].map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm sm:px-3 sm:text-xs ${
                      tech === "Go" || tech === "SQL Server"
                        ? "border-red-500/35 bg-red-500/15 text-red-100"
                        : "border-white/15 bg-white/5 text-white/85"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* DESKTOP ProjectsBtn */}
          <motion.div
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="hidden xl:flex"
          >
            <ProjectsBtn />
          </motion.div>
        </div>
      </div>

      {/* image */}
      <div className="w-full xl:w-[1200px] h-full absolute right-0 bottom-0 pointer-events-none">
        {/* bg img */}
        <div className="bg-explosionMobile xl:bg-explosion bg-cover bg-right bg-no-repeat opacity-55 xl:opacity-100 w-full h-full absolute mix-blend-color-dodge translate-z-0" />

        {/* particles */}
        <div className="absolute inset-0 opacity-75 xl:opacity-100">
          <ParticleContainer />
        </div>

        {/* avatar + red glows (mobile/tablet only, bottom-right) */}
        <div className="absolute -top-12 -right-10 h-64 w-64 rounded-full bg-red-500/30 blur-[80px] xl:hidden" />
        <div className="pointer-events-none absolute bottom-[72px] right-2 z-[6] w-[205px] sm:bottom-[72px] sm:right-4 sm:w-[260px] md:bottom-[76px] md:right-6 md:w-[320px] lg:bottom-[76px] lg:right-10 lg:w-[380px] xl:hidden">
          <div className="absolute left-2 top-8 h-52 w-52 rounded-full bg-accent/45 blur-[65px]" />
          <div className="absolute bottom-6 left-6 h-40 w-40 rounded-full bg-red-600/40 blur-[50px]" />
          {/* <Image
            src="/avatar.png"
            width={678}
            height={678}
            priority
            alt="Satrio Prio Cahyo Utomo"
            className="relative h-auto w-full drop-shadow-2xl"
          /> */}
          <div className="absolute inset-x-0 bottom-10 h-16 md:h-20"/>
        </div>

        {/* avatar img (DESKTOP) */}
        <motion.div
          variants={fadeIn("up", 0.2)}
          initial="hidden"
          animate="show"
          exit="hidden"
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="hidden xl:block w-full h-full max-w-[737px] max-h-[678px] absolute -bottom-32 lg:bottom-0 lg:right-[8%]"
        >
          <Avatar />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
