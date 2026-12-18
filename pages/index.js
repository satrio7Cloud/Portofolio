// next image
import Image from "next/image";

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
      <div className="relative z-10 xl:static w-full h-full bg-gradient-to-r from-primary/10 via-black/30 to-black/10">
        <div className="text-left flex flex-col justify-start px-5 pb-24 pt-[88px] sm:px-8 sm:pt-[115px] xl:justify-center xl:px-[15px] xl:pt-40 xl:pb-0 xl:text-left min-h-full container mx-auto">
          {/* eyebrow badge pill (mobile/tablet only) */}
          <motion.p
            variants={fadeIn("left", 0.1)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm sm:text-xs xl:hidden"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
            Backend Engineer | Software Engineer
          </motion.p>

          {/* title */}
          <motion.h1
            variants={fadeIn("down", 0.1)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h1 mb-3 xl:mb-8"
          >
            Building Scalable <br className="xl:hidden" />
            Systems <br className="hidden xl:block" />
            Into <br className="xl:hidden" />
            <span className="text-accent">Digital Future</span>
          </motion.h1>

          {/* subtitle (DESKTOP — tidak diubah) */}
          <motion.p
            variants={fadeIn("down", 0.1)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="hidden xl:block max-w-sm xl:max-w-xl mx-auto xl:mx-0 mb-10 xl:mb-16"
          >
            Hi, I’m Satrio. I mostly work behind the scenes—building reliable
            APIs, keeping databases fast, and turning messy problems into clean,
            maintainable systems. I care about performance, security, and
            writing code that actually holds up in production.
          </motion.p>

          {/* subtitle (mobile/tablet only, concise copy) */}
          <motion.p
            variants={fadeIn("right", 0.15)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-md text-[14px] leading-relaxed text-white/75 sm:text-base xl:hidden"
          >
            Hi, I’m Satrio. I mostly work behind the scenes—building reliable
            APIs, keeping databases fast, and turning messy problems into clean,
            maintainable systems. I care about performance, security, and
            writing code that actually holds up in production.
          </motion.p>

          <motion.div
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mt-5 xl:hidden"
          >
            <Socials circular />
          </motion.div>

          {/* actions + tech stack pills (mobile/tablet only) */}
          <motion.div
            variants={fadeIn("left", 0.25)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="relative z-10 mt-6 xl:hidden"
          >
            <div className="flex flex-col gap-3">
              {/* Baris 1: MY PROJECTS + Experience (tidak duplikat Contact & Download) */}
              <div className="flex items-center gap-3.5">
                <div className="shrink-0">
                  <ProjectsBtn small />
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-[12px] font-semibold text-white backdrop-blur-sm transition active:scale-95"
                >
                  Experience
                  <HiArrowRight className="text-sm text-accent" />
                </Link>
              </div>

              {/* Baris 2: core stack pills dari resume (animasi mengikuti parent actions) */}
              <motion.div
                variants={fadeIn("right", 0.3)}
                className="mt-1 flex max-w-[240px] flex-wrap gap-2"
              >
                {[
                  "Go",
                  "SQL Server",
                  "PostgreSQL",
                  "Spring Boot",
                  ".NET",
                  "Kafka",
                  "Docker / K8s",
                  "React",
                ].map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-sm ${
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

          {/* DESKTOP ProjectsBtn — tidak diubah */}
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
        {/* bg img (mobile lebih hidup, desktop tetap opacity-100) */}
        <div className="bg-explosionMobile xl:bg-explosion bg-cover bg-right bg-no-repeat opacity-55 xl:opacity-100 w-full h-full absolute mix-blend-color-dodge translate-z-0">
          {" "}
        </div>

        {/* particles (mobile ditingkatkan opacity-nya, desktop tetap opacity-100) */}
        <div className="absolute inset-0 opacity-75 xl:opacity-100">
          <ParticleContainer />
        </div>

        {/* avatar + red glows (mobile/tablet only, bottom-right) */}
        <div className="absolute -top-12 -right-12 h-64 w-64 rounded-full bg-red-500/30 blur-[80px] xl:hidden" />
        <div className="pointer-events-none absolute bottom-[64px] -right-5 z-[6] w-[225px] sm:w-[270px] xl:hidden">
          <div className="absolute left-2 top-8 h-52 w-52 rounded-full bg-accent/45 blur-[65px]" />
          <div className="absolute bottom-6 left-6 h-40 w-40 rounded-full bg-red-600/40 blur-[50px]" />
          <Image
            src="/avatar.png"
            width={678}
            height={678}
            alt="Satrio Avatar"
            className="relative h-auto w-full drop-shadow-2xl"
          />
        </div>

        {/* avatar img (DESKTOP — tidak diubah) */}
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
