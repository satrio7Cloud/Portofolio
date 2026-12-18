import Link from "next/link";
import {
  RiInstagramLine,
  RiWhatsappLine
} from "react-icons/ri";
import { RxLinkedinLogo, RxGithubLogo, RxDownload, RxEnvelopeClosed } from "react-icons/rx";

// circular: mobile hero variant — each icon sits in a dark round button.
// Default (header/desktop) keeps the original naked-icon row unchanged.
const Socials = ({ circular = false, className = "" }) => {
  const linkClass = circular
    ? "flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-lg backdrop-blur-sm transition-all duration-300 hover:border-accent hover:text-accent active:scale-95"
    : "hover:text-accent transition-all duration-300";
  return (
    <div
      className={`${
        circular
          ? "flex items-center gap-2.5 text-lg sm:gap-3"
          : "flex items-center gap-x-5 text-lg"
      } ${className}`}
    >
      <Link
        href={"https://www.instagram.com/satrio.tio99/"}
        aria-label="Instagram"
        className={linkClass}
      >
        <RiInstagramLine />
      </Link>
      <Link
        href={"https://github.com/satrio7Cloud"}
        aria-label="GitHub"
        className={linkClass}
      >
        <RxGithubLogo />
      </Link>
      <Link
        href={"https://www.linkedin.com/in/satrio-utomo-4104b1217"}
        aria-label="LinkedIn"
        className={linkClass}
      >
        <RxLinkedinLogo />
      </Link>
      <Link
        href={"mailto:satriomozza@gmail.com"}
        aria-label="Email"
        className={linkClass}
      >
        <RxEnvelopeClosed />
      </Link>
      <Link
        href="https://wa.me/6285156419062"
        aria-label="WhatsApp"
        className={linkClass}
        target="_blank"
        rel="noopener noreferrer"
      >
        <RiWhatsappLine />
      </Link>
       <Link
        href="/satrio-cv.pdf"
        aria-label="Download CV"
        download
        className={linkClass}
      >
        <RxDownload />
      </Link>
    </div>
  );
};

export default Socials;
