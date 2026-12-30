"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How early should I arrive?",
    answer:
      "Plan to arrive at your pickup point 20 minutes before departure. Have your booking confirmation ready to show when you board.",
  },
  {
    question: "Can I choose my seat?",
    answer:
      "Yes. You can select an available seat during the booking process.",
  },
  {
    question: "Where can I find my booking?",
    answer:
      "Open My bookings and enter your booking details to view your ticket.",
  },
  {
    question: "Can I board midway?",
    answer: "Yes, choose an available boarding stop.",
  },
  {
    question: "How do I get my ticket?",
    answer: "Download the PDF from My bookings.",
  },
  {
    question: "Can I book for others?",
    answer: "Enter the lead passenger details.",
  },
  {
    question: "Can I pay at the station?",
    answer: "Choose Pay at station when booking.",
  },
  {
    question: "Can I cancel?",
    answer: "Manage cancellations in My bookings.",
  },
];

export default function FAQ() {
  const [opened, setOpened] = useState(0);

  const toggleFAQ = (index) => {
    setOpened(opened === index ? -1 : index);
  };

  return (
    <section className="w-full bg-[#123d30] py-[60px] text-white max-[560px]:py-[44px]">
      <div className="mx-auto max-w-[1280px] px-8 max-[800px]:px-[18px] max-[560px]:px-[14px]">

        {/* Section Heading */}
        <div className="mb-8">
          <span className="text-[10px] font-extrabold tracking-[1.2px] text-[#d7f18c]">
            NEED SOME HELP?
          </span>

          <h2 className="mb-[10px] mt-2 text-[36px] font-extrabold leading-tight tracking-[-1.5px] text-white max-[560px]:text-[31px]">
            Frequently asked questions
          </h2>

          <p className="text-[13px] text-[#bfd0bd]">
            Everything you need to know before your journey.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="grid gap-3">
          {faqs.map((faq, index) => {
            const isOpen = opened === index;

            return (
              <div
                key={faq.question}
                className="rounded-[13px] border border-white/10 bg-white/[0.11] px-[17px] transition-colors duration-200 hover:bg-white/[0.14]"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-[17px] text-left"
                >
                  <strong className="text-[13px] font-bold text-white">
                    {faq.question}
                  </strong>

                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#d8f18b] text-[#123d30]">
                    {isOpen ? (
                      <Minus size={16} />
                    ) : (
                      <Plus size={16} />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-[17px] pr-10">
                    <p className="text-[12px] leading-[1.7] text-[#c7d6c9]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Link */}
        <div className="mt-7">
          <a
            href="#booking"
            className="inline-flex items-center justify-center rounded-full bg-[#d8f18b] px-5 py-[13px] text-[12px] font-bold text-[#123d30] transition hover:bg-[#c8e779]"
          >
            Book your next trip
          </a>
        </div>

      </div>
    </section>
  );
}