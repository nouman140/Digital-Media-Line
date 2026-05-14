import { useState } from "react";
const faqs = [
  {
    question: "Why Use PPC?",
    answer: "PPC helps businesses generate targeted traffic and instant leads.",
  },
  {
    question: "How does Google Ads work?",
    answer:
      "Google Ads displays your business on top of search results based on keywords.",
  },
  {
    question: "Is PPC better than SEO?",
    answer:
      "Both are effective. PPC gives quick results while SEO builds long-term traffic.",
  },
];
const FAQ = () => {
  const [open, setOpen] = useState(null);
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Frequently Asked Questions
        </h2>
        <div className="mt-12 space-y-5">
          {faqs.map((faq, index) => (
            <div key={index} className="border rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full text-left p-6 font-bold text-lg bggray-100"
              >
                {faq.question}
              </button>
              {open === index && (
                <div className="p-6 text-gray-600 leading-8">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FAQ;
