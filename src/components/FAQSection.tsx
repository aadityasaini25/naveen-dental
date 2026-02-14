'use client';

import { useState } from 'react';

export default function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "What are dental implants?",
      answer: "Dental implants are titanium posts surgically placed into the jawbone to replace missing tooth roots. They provide a strong foundation for fixed or removable replacement teeth that look, feel, and function like natural teeth."
    },
    {
      question: "How long do dental implants last?",
      answer: "With proper care and regular dental checkups, dental implants can last 15 years or more, and in many cases, they last a lifetime. Good oral hygiene and healthy gums are key to long-term success."
    },
    {
      question: "Are dental implants painful?",
      answer: "Most patients experience minimal discomfort during and after the procedure. Local anesthesia or sedation is used to ensure comfort, and mild soreness afterward can be managed with prescribed pain medication."
    },
    {
      question: "Who is a good candidate for dental implants?",
      answer: "Ideal candidates are individuals with healthy gums, sufficient bone density, and good overall health. Even if you’ve experienced bone loss, advanced options like bone grafting can make implants possible."
    },
    {
      question: "How do I care for dental implants?",
      answer: "Dental implants require the same care as natural teeth — brushing twice daily, flossing regularly, and routine dental checkups. Avoid smoking and maintain good oral hygiene to extend their lifespan."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="section-padding max-w-7xl mx-auto px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <div className="uppercase tracking-[0.2em] text-[10px] md:text-sm font-bold text-gray-400 mb-4">Common Enquiries</div>
          <h2 className="text-3xl md:text-6xl font-bold font-heading text-gray-950 tracking-tight leading-tight">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
          <div className="w-24 h-1.5 bg-brandGold mx-auto rounded-full mt-8 opacity-80"></div>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`premium-card p-2 transition-all duration-500 ${openFAQ === index ? 'bg-white shadow-elegant' : 'bg-white shadow-sm hover:shadow-md'}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 md:p-8 text-left font-bold flex justify-between items-center group"
              >
                <span className={`flex-grow pr-6 text-lg md:text-xl font-heading tracking-tight transition-colors duration-300 ${openFAQ === index ? 'text-brandPurple' : 'text-gray-900 group-hover:text-brandTeal'}`}>
                  {faq.question}
                </span>
                <span className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border ${openFAQ === index ? 'bg-brandPurple text-white border-brandPurple rotate-180' : 'bg-gray-50 text-gray-400 border-gray-100 group-hover:border-teal-100 group-hover:text-brandTeal'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 md:p-8 md:pt-0 border-t border-gray-50 bg-gray-50/30 rounded-b-3xl mt-2">
                  <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-light tracking-tight italic">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-400 text-sm md:text-base font-light tracking-widest uppercase">
            Still have questions? <strong>Dr. Naveen Chauhan</strong> is here to help.
          </p>
        </div>
      </div>
    </section>
  );
}