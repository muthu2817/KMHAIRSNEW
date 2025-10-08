// pages/faq.js
'use client'
import { useRef, useState } from "react";
import { gsap } from "gsap";

const faqs = [
  {
    question: "What is your return policy?",
    answer: "We accept returns within 30 days of purchase with original packaging.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship worldwide with competitive shipping rates.",
  },
  {
    question: "How can I track my order?",
    answer: "You’ll receive a tracking number once your order is shipped.",
  },
  {
    question: "What is your return policy?",
    answer: "We accept returns within 30 days of purchase with original packaging.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship worldwide with competitive shipping rates.",
  },
  {
    question: "How can I track my order?",
    answer: "You’ll receive a tracking number once your order is shipped.",
  },
  {
    question: "What is your return policy?",
    answer: "We accept returns within 30 days of purchase with original packaging.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship worldwide with competitive shipping rates.",
  },
  {
    question: "How can I track my order?",
    answer: "You’ll receive a tracking number once your order is shipped.",
  },
];

export default function FAQPage() {
  return (
    <div className="max-h-screen px-6 py-12 mt-20">
      <h1 className="text-3xl font-bold text-center mb-10 text-stone-700">FAQs</h1>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  const answerRef = useRef();

  const toggle = () => {
    const el = answerRef.current;
    if (isOpen) {
      gsap.to(el, {
        height: 0,
        duration: 0.3,
        ease: "power2.inOut",
        onComplete: () => setIsOpen(false),
      });
    } else {
      setIsOpen(true);
      gsap.set(el, { height: "auto" });
      gsap.fromTo(
        el,
        { height: 0 },
        {
          height: el.scrollHeight,
          duration: 0.3,
          ease: "power2.inOut",
        }
      );
    }
  };

  return (
    <div className="bg-gray-100 shadow rounded-md">
      <button
        onClick={toggle}
        className="w-full text-left px-4 py-3 font-semibold text-gray-800 flex justify-between items-center"
      >
        {question}
        <span className="ml-2">{isOpen ? "−" : "+"}</span>
      </button>
      <div
        ref={answerRef}
        className="overflow-hidden px-4 text-gray-600"
        style={{ height: 0 }}
      >
        <div className="py-3">{answer}</div>
      </div>
    </div>
  );
}
