import ImageSlider from "./Gallery";
import { IoMdArrowRoundForward } from "react-icons/io";
import { GrGallery } from "react-icons/gr";
import Link from "next/link";



const Gallery = () => {
  return (
    <>
      <div className="capitalize md:mt-[32px] ip:mt-12">
        <h2 className="text-[#00c900] text-[24px] text-center font-[600]">photo gallery</h2>
        <h2 className="text-stone-700 text-[32px] text-center">Checkout photos of our products and factory</h2>
      </div>
      <div className="p-8 md:w-[1200px] ip:w-[350px] m-auto">
        <ImageSlider />
      </div>
      <Link href='/'>
        <div className="flex justify-center md:mb-8">
          <button className="bg-[#00c900] inline-flex justify-center items-center p-4 gap-4 rounded-full drop-shadow-xl">
            Open Gallery <GrGallery />
          </button>
        </div>
      </Link>
    </>
  );
};

export default Gallery;
