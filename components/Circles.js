// next img
import Image from "next/image";

const Circles = () => {
  return (
    <div className="pointer-events-none absolute -right-8 bottom-16 z-10 w-[150px] opacity-75 mix-blend-color-dodge animate-pulse duration-75 sm:-right-10 sm:w-[190px] xl:-right-6 xl:bottom-0 xl:w-[280px] xl:opacity-100">
      <Image
        src={"/circles.png"}
        width={260}
        height={200}
        className="h-auto w-full"
        alt=""
      />
    </div>
  );
};

export default Circles;
