// next img
import Image from "next/image";

const TopLeftImg = () => {
  return (
    <div className="absolute left-0 top-0 z-10 w-[150px] mix-blend-color-dodge opacity-50 sm:w-[200px] xl:w-[400px]">
      <Image
        src="/top-left-img.png"
        width={400}
        height={400}
        alt=""
        priority={true}
      />
    </div>
  );
};

export default TopLeftImg;
