import '../components/contactpage.scss';
import Footer from '../components/Footer';
// import ContactForm from '../components/dummy2';

export default function Page() {
  return (
    <>
      <div className="flex flex-col ip:flex-col md:flex-row justify-center items-center gap-10 md:gap-[100px] px-4 md:px-12 py-12 md:py-[6rem] bg-white md:w-full ip:w-[380px] ip:mt-[10%] md:mt-[10px]">
        {/* Text Section */}
        <div className="max-w-[500px] text-center md:text-left">
          <h3 className="text-stone-700 md:text-[96px] ip:text-[52px] font-[500]">Let's Talk</h3>
          <p className="text-stone-700 md:text-[24px] ip:text-[16px] mt-4 md:w-full w-[90%] mx-auto md:mx-0">
            Get in touch to start discussing your product needs.
            <br />Not sure where to start? We can help with that too.
          </p>
        </div>

        {/* Contact Form */}
        <div className="text-stone-700 w-full max-w-md flex justify-center items-center">
          <form className="flex flex-col gap-6 w-full bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-bold text-center mb-2">Get in Touch</h2>

            <input
              className="border-b-2 border-[#252525] text-[18px] py-2 px-1 focus:outline-none focus:border-[#c2850a] transition duration-300"
              type="text"
              placeholder="Full Name"
              required
            />

            <input
              className="border-b-2 border-[#252525] text-[18px] py-2 px-1 focus:outline-none focus:border-[#c2850a] transition duration-300"
              type="email"
              placeholder="Email"
              required
            />

            <input
              className="border-b-2 border-[#252525] text-[18px] py-2 px-1 focus:outline-none focus:border-[#c2850a] transition duration-300"
              type="tel"
              placeholder="Mobile Number"
              required
            />

            <textarea
              className="border-b-2 border-[#252525] text-[18px] py-2 px-1 h-24 resize-none focus:outline-none focus:border-[#c2850a] transition duration-300"
              placeholder="Details of your enquiry"
              required
            ></textarea>

            <button
              className=" bg-gradient-to-r from-[#c2850a] via-[#D2A637] to-[#c2850a] hover:bg-[#c2921f] transition-colors duration-300 w-[200px] py-3 rounded-full font-bold text-white self-center mt-4"
              type="submit"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Address cards */}
      <div className="my-[48px]" id='ContactCard'>
        <h2 className="text-[#FF470A] md:text-[48px] ip:text-[24px] text-center font-[300]">Where to find us</h2>
        <p className="text-center md:text-[24px] ip:text-[18px] text-[#252525]">We have two factory locations in India.</p>
        <div className="flex md:flex-row ip:flex-col gap-[100px] md:p-[48px] ip:p-[8px] justify-center capitalize">
          <div className="location_1">
            <h2>
              Karaikkudi, Tamilnadu.
            </h2>
            <h6>Address</h6>
            <p>No.408, ragavendra nagar,<br />patharakudi,sivgangai district,karaikkudi,<br />Tamilnadu -630307.</p> <br />
            <h6>Mail:</h6>
            <a href="mailto:sales@kmhairinternational.com">sales@kmhairinternational.com</a>
            <br />
            <h6>Phone:</h6>
            <a href="tel: +917200996170">91-72009 96170</a><br />
            <a href="tel: +917904431199">91-79044 31199</a><br />
            <a href="tel: +919360812093">91-93608 12093</a><br />
            <p className='text-[#29e8ae] text-[32px] pt-2'>Get direction</p>
          </div>
          <div className="location_2">
            <h2>
              chennai, Tamilnadu.
            </h2>
            <h6>Address</h6>
            <p>No.2/24,MIG 2, town center,<br />gandhi nagar main road, kattankulathur<br /> Tamilnadu -603203.</p> <br />
            <h6>Mail:</h6>
            <a href="mailto:sales@kmhairinternational.com">sales@kmhairinternational.com</a>
            <br />
            <h6>Phone:</h6>
            <a href="tel: +917200996170">91-72009 96170</a><br />
            <a href="tel: +917904431199">91-79044 31199</a><br />
            <a href="tel: +919360812093">91-93608 12093</a><br />
            <p className='text-[#29e8ae] text-[32px] pt-2'>Get direction</p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )

}