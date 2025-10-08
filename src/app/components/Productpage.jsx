'use client';
import { useState } from 'react';
import { rawHair } from '../Data/CategoryData';
import Link from 'next/link';

const Products = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const productCategories = [
    'All products',
    'natural black',
    'natural grey',
    'remy dyed hair',
  ];

  return (
    <>
      <h1 className='font-[600] text-stone-700 ip:text-3xl md:text-4xl p-2 text-center md:mt-[96px]'>
        Our Products
      </h1>
      <div className='capitalize'>

        <p className='text-stone-700 text-justify p-[2px] m-auto ip:tracking-tight md:tracking-normal md:w-[1200px] ip:w-[350px] '>We offer our products in the following three categories: natural black, natural grey, and remy dyed hair. Each category includes a range of products to explore. Check out our collection! <br />
          <span className='md:hidden ip:inline italic text-[16px] my-8 font-[600]'>(Scroll to view the categories)</span></p>
        <div className='flex flex-col justify-center m-auto p-8 md:w-[1300px] bg-[#] rounded-[10px] ip:w-screen capitalize'>
          <div className="overflow-x-auto scrollbar-hide scroll-smooth whitespace-nowrap">
            <div className="md:w-[1200px] relative ip:w-[900px]">
              <div className="flex bg-white border border-stone-700 rounded-full overflow-hidden shadow-md">
                {productCategories.map((category, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`capitalize w-full md:px-6 ip:px-3 md:py-3 ip:py-3 md:text-[16px] ip:text-[14px] border-1 font-medium  ${activeIndex === index
                      ? 'bg-[#00c900] text-white'
                      : 'text-stone-700 hover:bg-[#00c900] hover:text-white'
                      }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div>
            {/* All prodcut div */}
            {activeIndex == 0 && (
              <div className="text-stone-700 md:mt-10 ip:mt-5 px-4">
                {rawHair.map((sub, idx) => (
                  <div key={idx} className="flex flex-col justify-center items-center gap-6 md:gap-8 mb-10">
                    <h2 className="text-center text-2xl md:text-3xl font-semibold text-stone-700">
                      {sub.Category}
                    </h2>

                    <div className="flex flex-wrap justify-center gap-6">
                      {sub.sub.map((sub_1, subIdx) => (
                        <div
                          key={subIdx}
                          className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 w-[350px] md:w-[380px] p-4 text-center"
                        >
                          <Link href={`/products/${sub_1.id}`}>
                            <img
                              className="w-full h-[320px] md:h-[350px] ip:object-fill md:object-fill rounded-lg hover:scale-105 transition-transform duration-300"
                              src={sub_1.img_path}
                              alt={sub_1.Category}
                            />
                            <p className="capitalize mt-4 text-lg font-medium text-stone-700">
                              {sub_1.Category}
                            </p>
                          </Link>
                        </div>
                      ))}
                    </div>

                    <div className="border-b border-[#517891] w-full mt-6"></div>
                  </div>
                ))}
              </div>
            )}

            {/* Category div */}

            {activeIndex > 0 && (
              <div className="text-stone-700 px-4">
                <h2 className="text-center text-2xl md:text-3xl font-semibold mt-8 mb-6">
                  {rawHair[activeIndex - 1].Category}
                </h2>

                <div className="flex flex-wrap justify-center gap-6">
                  {rawHair[activeIndex - 1].sub.map((subCategory, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 w-[300px] md:w-[380px] p-4 text-center"
                    >
                      <Link href={`/products/${subCategory.id}`}>
                        <img
                          className="w-full h-[300px] md:h-[350px] object-fill rounded-lg hover:scale-105 transition-transform duration-300"
                          src={subCategory.img_path}
                          alt={subCategory.Category}
                        />
                      </Link>
                      <p className="capitalize mt-4 text-lg font-medium">
                        {subCategory.Category}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}


          </div>
        </div>
      </div>
    </>
  );
}

export default Products;



