import { BsArrowRight } from "react-icons/bs";
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";
import Blub from "../../components/Bulb";
import Circles from "../../components/Circles";

const Contact = () => {
  return (
    <div className="relative min-h-full bg-primary/30">
      <Circles />
      <div className="relative z-20 container mx-auto pt-24 pb-20 xl:py-32 text-center xl:text-left flex items-center justify-center min-h-full">
        {/* text & form */}
        <div className="flex flex-col w-full max-w-[700px]">
          {/* text */}
          <motion.h2
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2 text-center mb-2 xl:mb-4"
          >
            Let&apos;s <span className="text-accent">connect.</span>
          </motion.h2>
          <motion.p
            variants={fadeIn("up", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mx-auto mb-5 max-w-[420px] text-center text-[13px] text-white/60 sm:text-sm xl:mb-8"
          >
            Based in Depok, Indonesia. Open to backend and software engineering
            opportunities — reach me at{" "}
            <a
              href="mailto:satriomozza@gmail.com"
              className="text-accent hover:underline"
            >
              satriomozza@gmail.com
            </a>
            .
          </motion.p>
          {/* form */}
          <motion.form
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            action="https://formspree.io/f/mpwdlrdq"
            method="POST"
            className="flex-1 flex flex-col gap-4 xl:gap-6 w-full mx-auto"
          >
            {/* input group */}
            <div className="flex flex-col gap-6 sm:flex-row w-full">
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="input"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="input"
                required
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="input"
            />
            <textarea
              name="message"
              placeholder="Message"
              className="textarea"
              required
            ></textarea>

            <button
              type="submit"
              className="btn rounded-full border border-white/50 max-w-[170px] px-8 transition-all 
      duration-300 flex items-center justify-center overflow-hidden hover:border-accent group"
            >
              <span
                className="group-hover:-translate-y-[120%] 
        group-hover:opacity-0 transition-all duration-500"
              >
                Send
              </span>
              <BsArrowRight
                className="-translate-y-[120%] opacity-0 group-hover:flex 
        group-hover:-translate-y-0 group-hover:opacity-100 transition-all duration-300 absolute text-[22px]"
              />
            </button>
          </motion.form>
        </div>
      </div>
      <Blub />
    </div>
  );
};

export default Contact;
