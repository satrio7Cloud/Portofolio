// components
import ServiceSlider from "../../components/ServiceSlider";
import Blub from "../../components/Bulb";
import Circles from "../../components/Circles";

// framer motion
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

const Services = () => {
  return (
    <div className="min-h-full bg-primary/30 pt-[92px] pb-24 px-5 sm:px-8 md:pt-28 md:pb-28 xl:py-36 xl:px-0 xl:pr-16 flex items-center">
      <Circles />
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-y-6 xl:gap-x-10 items-start">
          {/* text */}
          <div className="text-left flex w-full xl:w-[32vw] flex-col">
            <motion.span
              variants={fadeIn("up", 0.1)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-sm sm:text-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              What I Do
            </motion.span>
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 mb-2 sm:mb-3 xl:mt-2"
            >
              Services <span className="text-accent">.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-2 max-w-[420px] text-[13px] leading-relaxed text-white/70 sm:text-[15px]"
            >
              I focus on backend development — designing robust RESTful APIs,
              optimizing databases, and building scalable, high-performance
              system architectures. From microservices and event-driven
              systems to secure authentication, I help teams ship reliable
              digital products.
            </motion.p>
          </div>

          {/* slider */}
          <motion.div
            variants={fadeIn("down", 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="w-full xl:max-w-[65%]"
          >
            <ServiceSlider />
          </motion.div>
        </div>
      </div>
      <Blub />
    </div>
  );
};

export default Services;
