import React, { useState } from 'react';

const faqs = [
  {
    question: "How does the Olive food scanner work?",
    answer: "Simply open the app and scan any product's barcode. Olive instantly cross-references our database of over 1 million products, scores the item out of 100, and flags any harmful ingredients — all within seconds."
  },
  {
    question: "What ingredients does Olive flag as harmful?",
    answer: "Olive flags a wide range of potentially harmful additives including artificial colors, preservatives, seed oils, high-fructose corn syrup, artificial sweeteners, and ingredients linked to health concerns by independent research."
  },
  {
    question: "Is Olive suitable for people with allergies?",
    answer: "Yes! Olive is an excellent tool for allergy management. The app clearly highlights common allergens including gluten, dairy, nuts, soy, and more, helping you make safe choices for your family."
  },
  {
    question: "How is Olive different from other food scanner apps?",
    answer: "Olive is 100% independent — we never accept brand deals, affiliate links, or advertising. Our scoring system is designed by registered holistic health experts, and we include independently lab-tested data that other apps simply don't have."
  },
  {
    question: "Can I use Olive to find healthy restaurants?",
    answer: "Yes! Olive includes a database of over 10,000 healthy-fats restaurants, making it easy to find dining options that align with your family's nutrition goals when you're eating out."
  },
  {
    question: "Is there a free version of Olive?",
    answer: "Olive offers a subscription-based model to ensure we remain fully independent and unbiased. We believe our pricing is fair given the value delivered — and we back it up with a satisfaction guarantee."
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-24 px-6 bg-[#eef0eb]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#253612] tracking-tight mb-4">
            Frequently Asked Questions by Parents
          </h2>
          <p className="text-lg text-[#253612]/65 font-medium">
            Everything you need to know about Olive.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-black/5 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left px-6 py-5 flex justify-between items-center gap-4"
              >
                <span className="font-semibold text-[#253612] text-base leading-snug">{faq.question}</span>
                <div className={`shrink-0 w-8 h-8 rounded-full border-2 border-[#253612]/15 flex items-center justify-center transition-transform duration-300 ${openIndex === i ? 'rotate-180 bg-[#253612] border-[#253612]' : ''}`}>
                  <svg className={`w-4 h-4 ${openIndex === i ? 'text-white' : 'text-[#253612]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5">
                  <p className="text-[#253612]/70 leading-relaxed font-medium">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#253612] text-white text-base font-bold rounded-full hover:bg-[#386641] transition-all shadow-lg hover:-translate-y-0.5 duration-200">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Download for iOS
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
