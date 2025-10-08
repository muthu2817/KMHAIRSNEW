'use client'
import { FaPlus, FaMinus } from "react-icons/fa";
import { useState } from "react";
import Link from "next/link";
import Btn from "./Buttons/Button";

const FAQ = () => {
    const faqData = [
        { question: "What types of human hair products do you offer?", answer: "We specialize in premium, unprocessed human hair, available in bulk or as bundles. Our offerings include a range of hair types, such as virgin hair, Remy hair, and single- and double-drawn hair in various textures (straight, wavy, curly) and lengths." },

        { question: "How can I place a bulk order?", answer: "To place a bulk order, contact our sales team via email or phone. We will guide you through the selection process, pricing, and any customizations available. Once you confirm your order, we will provide an invoice and payment instructions." },

        { question: "Do you offer custom textures, colors, or packaging?", answer: "Absolutely! We offer custom textures, colors, and packaging options to meet your specific requirements. Custom orders may have a longer lead time, so reach out to our team for details on customization and timelines." },

        { question: " How is the hair sourced?", answer: "We ethically source our human hair directly from donors, ensuring it is unprocessed and free from synthetic or animal hair. Our sourcing process follows fair trade principles and maintains the highest quality standards." },
        {
          question: " What is your processing and delivery time?", answer: "Our standard processing time is typically 7-15 business days for bulk orders, though it may vary based on order size and customization. Delivery times depend on your location and shipping method; our team will provide an estimated delivery date when you place your order."
        }
    ];

    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="text-[#252525] md:my-20 md:px-20 ip:p-6 flex flex-col justify-center items-center">
      {/* Title */}
      <h2 className="text-center text-3xl md:text-4xl font-semibold mb-10">
        Frequently Asked Questions
      </h2>

      {/* FAQ List */}
      <div className="w-full max-w-4xl">
        {faqData.map((faq, index) => (
          <div
            key={index}
            className="border-b border-gray-300 py-6 transition"
          >
            {/* Question */}
            <div
              onClick={() => toggleFAQ(index)}
              className="flex justify-between items-center cursor-pointer group"
            >
              <p className="text-lg font-medium group-hover:text-purple-600 transition">
                {faq.question}
              </p>
              <div className="w-8 h-8 bg-stone-700 flex justify-center items-center rounded-md">
                {openIndex === index ? (
                  <FaMinus className="text-white text-sm" />
                ) : (
                  <FaPlus className="text-white text-sm" />
                )}
              </div>
            </div>

            {/* Answer */}
            {openIndex === index && (
              <div className="mt-4 text-gray-600 leading-relaxed text-[15px] animate-fadeIn">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* FAQ Page Button */}
      <Link href="/faq" className="mt-10">
       <Btn text='FAQ'/>
      </Link>
    </section>
    );
};

export default FAQ;


