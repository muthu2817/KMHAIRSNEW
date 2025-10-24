import Product from "../components/ProductSlider";

export default function Page() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex flex-col justify-center items-center bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 overflow-hidden">
        {/* Decorative Shapes */}
        <div className="absolute -top-12 -left-12 w-60 h-60 bg-pink-300 rounded-full opacity-30 animate-pulse blur-3xl z-0"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-indigo-400 rounded-full opacity-30 animate-pulse blur-2xl z-0"></div>
        
        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center space-y-5 text-center px-4">
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg">
            Elevate Your Experience
          </h1>
          <p className="max-w-xl text-lg text-white/90">
            Discover our exclusive products and see what sets us apart. Enjoy seamless scrolling and a stunning presentation right on this page.
          </p>
          <button className="mt-4 px-7 py-3 bg-white/85 hover:bg-white shadow-md rounded-xl font-bold text-gray-800 transition-all duration-200">
            Explore Products
          </button>
        </div>
      </section>

      {/* Product Slider Section */}
      <div className="py-20 bg-gradient-to-br from-white via-blue-50 to-purple-50 relative">
        {/* Optional top wave SVG decoration */}
        <svg className="absolute -top-24 left-0 w-full h-24" viewBox="0 0 1440 120">
          <path fill="#a5b4fc" fillOpacity="0.3" d="M0,64L1440,0L1440,128L0,128Z"></path>
        </svg>
        <div className="max-w-6xl mx-auto px-6">
    
          <Product />
        </div>
      </div>
    </>
  );
}
