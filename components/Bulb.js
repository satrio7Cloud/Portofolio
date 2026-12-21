// next img
import Image from "next/image";

const Bulb = () => {
  return (
    <div className="pointer-events-none absolute -left-14 bottom-16 z-10 w-[150px] rotate-12 opacity-70 mix-blend-color-dodge animate-pulse duration-75 sm:-left-16 sm:w-[190px] xl:-left-20 xl:bottom-2 xl:w-[240px] xl:opacity-90">
      <Image
        src={"/bulb.png"}
        width={260}
        height={200}
        className="h-auto w-full"
        alt=""
      />
    </div>
  );
};

export default Bulb;
