import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import {
  HiHome,
  HiUser,
  HiViewColumns,
  HiRectangleGroup,
  HiEnvelope,
} from "react-icons/hi2";

export const navData = [
  { name: "home", path: "/", icon: <HiHome /> },
  { name: "about", path: "/about", icon: <HiUser /> },
  { name: "services", path: "/services", icon: <HiRectangleGroup /> },
  { name: "work", path: "/work", icon: <HiViewColumns /> },
  { name: "contact", path: "/contact", icon: <HiEnvelope /> },
];

const Nav = () => {
  const { pathname } = useRouter();

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] inset-x-0 z-50 flex justify-center px-3 sm:bottom-6 sm:px-6 xl:inset-x-auto xl:bottom-auto xl:top-1/2 xl:right-6 xl:-translate-y-1/2 xl:px-0"
    >
      {/* Glass dock (mobile/tablet) -> Floating vertical rail (desktop xl+) */}
      <div className="relative flex w-full max-w-[390px] items-center justify-between gap-1 rounded-2xl border border-white/15 bg-primary/80 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:w-auto sm:max-w-none sm:gap-1.5 sm:rounded-full sm:p-2 lg:gap-2 xl:flex-col xl:gap-1.5 xl:rounded-full xl:bg-primary/75 xl:p-2 xl:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
        {navData.map((link) => {
          const isActive =
            link.path === "/"
              ? pathname === "/"
              : pathname.startsWith(link.path);

          return (
            <Link
              key={link.path}
              href={link.path}
              aria-label={link.name}
              aria-current={isActive ? "page" : undefined}
              className={`group relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 px-1 text-[10px] font-medium capitalize tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 sm:flex-none sm:flex-row sm:gap-2 sm:rounded-full sm:px-3.5 sm:py-2 sm:text-xs md:px-4 md:text-[13px] lg:px-5 xl:h-11 xl:w-11 xl:gap-0 xl:p-0 ${
                isActive ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {/* Animated active pill */}
              {isActive && (
                <motion.span
                  layoutId="navActivePill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl border border-accent/35 bg-white/10 shadow-[0_0_18px_rgba(241,48,36,0.18)] sm:rounded-full xl:border-accent/40 xl:bg-white/15 xl:shadow-[0_0_20px_rgba(241,48,36,0.22)]"
                />
              )}

              {/* Active accent indicator: bottom dot on mobile/tablet, right bar on desktop */}
              {isActive && (
                <>
                  <span className="absolute -bottom-0.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full sm:hidden" />
                  <span className="hidden xl:block xl:absolute xl:-right-[5px] xl:top-1/2 xl:h-4 xl:w-[3px] xl:-translate-y-1/2 xl:rounded-full" />
                </>
              )}

              {/* Icon */}
              <span
                className={`relative z-10 text-[18px] transition-transform duration-200 group-hover:scale-110 sm:text-base xl:text-[19px] ${
                  isActive ? "text-accent" : ""
                }`}
              >
                {link.icon}
              </span>

              {/* Label (shown on mobile & tablet, hidden on desktop rail) */}
              <span className="relative z-10 whitespace-nowrap leading-none xl:hidden">
                {link.name}
              </span>

              {/* Floating tooltip (desktop xl+ only) */}
              <span className="pointer-events-none hidden xl:flex xl:items-center xl:absolute xl:right-14 xl:translate-x-1.5 xl:opacity-0 xl:transition-all xl:duration-200 xl:group-hover:translate-x-0 xl:group-hover:opacity-100">
                <span className="relative whitespace-nowrap rounded-lg border border-white/15 bg-primary/95 px-3 py-1.5 text-xs font-medium capitalize tracking-wide text-white shadow-xl backdrop-blur-md">
                  {link.name}
                  <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-white/15 bg-primary/95" />
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Nav;