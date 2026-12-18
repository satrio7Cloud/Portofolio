// next img
import Image from "next/image";

// next link
import Link from "next/link";

// components
import Socials from "../components/Socials";
import Head from "next/head";

const Header = () => {
  return (
    <>
      <Head>
        <title>Satrio | TIo</title>
      </Head>
      <header className="absolute z-30 w-full flex items-center border-b border-white/10 px-5 sm:px-8 md:border-0 xl:px-0 xl:h-[120px]">
        <div className="container mx-auto ">
          <div className="flex flex-row justify-between items-center py-5 sm:py-8">
            {/* logo */}
            <Link href={"/"} aria-label="Satrio — home">
              <div className="w-[160px] sm:w-[220px] h-10 xl:h-12 flex items-center justify-start xl:justify-center">
                <span className="text-white text-[32px] sm:text-[50px] leading-none">
                  Satrio<span className="text-accent">.</span>
                </span>
              </div>
            </Link>
            {/* socials (tablet/desktop header; on phones they live in the hero) */}
            <div className="hidden md:block">
              <Socials />
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
