import AboutComponent from "./components/aboutTxt";
import Footer from "./components/Footer";
import Blog from "./components/Blog";
import FAQ from "./components/FAQ";
import App from "./components/bannerPage";
import Product from  './components/ProductSlider';
import InstaDiv from './components/Instagram';
import CEOComponent from "./components/CEOMsg";



export default function Home() {
  return (
    <>
      <div className='whatsapp_float'>
        <a
          href="https://wa.me/7200996170"
          target="_blank"
          rel="noopener noreferrer"
          className="ip:hidden md:block fixed md:bottom-[30px] right-10 z-[2000] w-[100px] h-[60px] text-[30px] cursor-pointer sm:w-[70px] sm:h-[65px]"
        >
          <img
            src="/whatsapp.png" // or use Image if Next.js
            alt="WhatsApp"
            className="w-full h-full"
          />
        </a>

      </div>
      <App />
      <AboutComponent />
      <Product/>
      <CEOComponent/>
      <InstaDiv/>
      <Blog/>
      <FAQ/>
      <Footer/>
    </>
  );
}
