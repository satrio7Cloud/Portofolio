  // icons
  import {
    HiHome,
    HiUser,
    HiViewColumns,
    HiRectangleGroup,
    HiEnvelope,
  } from "react-icons/hi2";

  // nav data
  export const navData = [
    { name: "home", path: "/", icon: <HiHome /> },
    { name: "about", path: "/about", icon: <HiUser /> },
    { name: "services", path: "/services", icon: <HiRectangleGroup /> },
    { name: "work", path: "/work", icon: <HiViewColumns /> },
    {
      name: "contact",
      path: "/contact",
      icon: <HiEnvelope />,
    },
  ];
  import Link from "next/link";
  import { useRouter } from "next/router";

  const Nav = () => {
    const router = useRouter();
    const pathname = router.pathname;
    return (
      <nav
        className="flex flex-col items-center xl:justify-center gap-y-4 fixed h-max bottom-0 mt-auto xl:right-[2%] z-50 top-0 w-full
      xl:w-16 xl:max-w-md xl:h-screen "
      >
        {/* inner */}
        <div
          className="flex w-full xl:flex-col items-center justify-between xl:justify-center
      gap-y-10 px-4 md:px-40 xl:px-0 h-16 xl:h-max py-2 xl:py-8 bg-white/10 backdrop-blur-sm text-2xl xl:text-xl border-t border-white/10 xl:border-0 xl:rounded-full"
        >
          {navData.map((link, Index) => {
            const isActive = link.path === pathname;
            return (
              <Link
                className={`${
                  isActive && "text-accent"
                } relative flex items-center group hover:text-accent transition-all duration-300 p-2.5 xl:p-0`}
                href={link.path}
                key={Index}
              >
                {/* active indicator line (mobile bottom bar only) */}
                {isActive && (
                  <span className="absolute -top-[10px] left-1/2 h-[3px] w-12 -translate-x-1/2 rounded-full bg-accent xl:hidden" />
                )}
                {/* tooltip */}
                <div className="absolute pr-14 right-0 hidden xl:group-hover:flex">
                  <div className="bg-white relative flex text-primary items-center p-[6px] rounded-[3px]">
                    <div className="text-[12px] leading-none font-semibold capitalize">
                      {link.name}
                    </div>
                    {/* triangle */}
                    <div className="border-solid border-l-white border-l-8 border-y-transparent border-y-[6px] border-r-0 absolute -right-2"></div>
                  </div>
                </div>
                {/* icon */}
                <div>{link.icon}</div>
              </Link>
            );
          })}
        </div>
      </nav>
    );
  };

  export default Nav;
