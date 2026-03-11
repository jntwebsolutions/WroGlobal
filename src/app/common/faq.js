"use client";

import { useState, useRef, useEffect } from "react";
import "./style.css";
import { FaMinus, FaPlus } from "react-icons/fa6";
const faq = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const contentRefs = useRef([]);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    contentRefs.current.forEach((ref, idx) => {
      if (ref) {
        ref.style.maxHeight =
          openIndex === idx ? `${ref.scrollHeight}px` : "0px";
      }
    });
  }, [openIndex]);

  const faqs = [
    {
      question: "1. How does WRO ensure product quality and compliance?",
      answer:
        "WRO follows global quality standards, multi-stage inspections, and supplier audits to ensure every product meets international compliance and performance benchmarks.",
    },
    {
      question: "2. Which regions does WRO serve for trade services?",
      answer:
        "We operate across Asia, Europe, and Middle East, offering seamless international sourcing, logistics, and technical trade support for industrial clients.",
    },
    {
      question: "3. How does WRO manage logistics and delivery timelines?",
      answer:
        "Our supply chain management solutions ensures efficient planning, real-time tracking, and optimized delivery routes for on-schedule project execution worldwide.",
    },
    {
      question: "4. What industries benefit most from WRO’s expertise?",
      answer:
        "Manufacturing, construction, electronics, energy, and automotive sectors rely on WRO’s integrated industrial solutions, technical support, and global sourcing capabilities.",
    },
    {
      question: "5. What after-sales and technical support does WRO provide?",
      answer:
        "WRO offers installation guidance, industrial maintenance services, spare parts sourcing, and continuous technical assistance to ensure long-term system reliability and performance.",
    },
  ];
  return (
    <section id="faq">
      <div className="container">
        <div className="row top-head">
          <h2 className="main-head">Frequently Asked Questions (FAQ)</h2>
          <p className="textdesc">
            Get answers to common queries about our industrial trade services,
            sourcing coverage, and partnership processes.
          </p>
        </div>
        <div className="row">
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div
                className={`faq-item ${openIndex === index ? "active" : ""}`}
                key={index}
              >
                <button className="faq-question" onClick={() => toggle(index)}>
                  <div className="questions">{faq.question}</div>
                  <span className="arrow">
                    <FaMinus className="minus" />
                    <FaPlus className="plus" />
                  </span>
                </button>
                <div
                  className="faq-answer"
                  ref={(el) => {
                    contentRefs.current[index] = el;
                  }}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default faq;
