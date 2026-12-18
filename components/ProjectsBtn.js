// next image 
import Image from "next/image";

// next link
import Link from "next/link";

// icons
import { HiArrowRight } from 'react-icons/hi2'
// small: mobile hero variant (96px, like the mockup) — default keeps 185px
const ProjectsBtn = ({ small = false }) => {
  return <div className={small ? "shrink-0" : "mx-auto xl:mx-0"}>
    <Link href={'/work'} aria-label="My projects" className={`relative ${small ? "w-[96px] h-[96px]" : "w-[185px] h-[185px]"} flex justify-center items-center bg-circleStar bg-cover bg-center bg-no-repeat group`}
    >
      <Image src={'/rounded-text.png'} width={141} height={148} alt="" className={small ? "animate-spin-slow w-[70px] h-auto max-w-[70px]" : "animate-spin-slow wf-full h-full max-w-[141px] max-h-[148px]"}
      />
      <HiArrowRight className={`absolute ${small ? "text-xl" : "text-4xl"} group-hover:translate-x-2 transition-all duration-300`}
      />
    </Link>
  </div>;
};

export default ProjectsBtn;
