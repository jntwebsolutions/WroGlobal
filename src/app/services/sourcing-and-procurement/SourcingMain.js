import React from "react";
import SourcingPage from "../services";
import OurStrategicSourcingApproach from "../../assests/Our Strategic Sourcing Approach.webp";
import WhySourcingMatters from "../../assests/Why Consulting Matters.webp";
import { FaMedal } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineOnDeviceTraining } from "react-icons/md";
import { HiClipboardDocumentCheck } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { GiGlowingHands } from "react-icons/gi";

const Sourcing = () => {
  return (
    <SourcingPage
      className={"sourcing"}
      banner={{
        title: "Sourcing",
        desc: "We are your go-to global sourcing company for world-class equipment, innovative solutions, and sustainable cost savings.",
        breadcrumb: [
          { label: "Services", href: "/services" },
          { label: "Sourcing & Procurement" },
        ],
      }}
      smartSourcing={{
        title: "Smart Sourcing, Superior Results",
        desc: "At WRO Group, we deliver expert sourcing solutions for premium industrial, electronic, and automotive equipment. As a trusted global sourcing company, we connect businesses with high-performance solutions tailored for their operational and financial objectives. Leveraging over four years of market expertise, our integrated sourcing strategies ensure reliable supply, certified quality, and cost-efficient procurement. We empower industries to achieve sustainable growth and competitive advantage.",
        leftImg: OurStrategicSourcingApproach,
        leftAlt: "Our Strategic Sourcing Approach",
        rightTitle: "Our Strategic Sourcing Approach",
        rightDesc:
          "As a trusted Industrial Systems and Solutions provider, we follow a transparent, data-driven, and globally coordinated sourcing process that prioritizes long-term value creation. Our proven systems combine supply chain management solutions with deep industry expertise to streamline procurement from start to finish. From supplier identification to on-time delivery, every project is managed with precision, accountability, and strict adherence to quality standards, ensuring your operations run smoother, faster, and more profitably.",
      }}
      boxes={[
        {
          position: "left",
          icon: <FaMedal />,
          title: "Requirement Analysis",
          text: "We take time to understand your unique operational needs to design efficient, scalable sourcing frameworks.",
        },
        {
          position: "middle",
          icon: <IoDocumentText />,
          title: "Supplier Identification",
          text: "We partner with verified manufacturers and factories for quality assurance & consistent delivery performance.",
        },
        {
          position: "right",
          icon: <MdOutlineOnDeviceTraining />,
          title: "Quality Verification",
          text: "Our team conducts rigorous testing and inspections to guarantee compliance and reliability.",
        },
        {
          position: "left",
          icon: <HiClipboardDocumentCheck />,
          title: "Negotiation & Procurement",
          text: "We help you secure competitive pricing and favorable procurement terms for long-term savings.",
        },
        {
          position: "middle",
          icon: <FaSearch />,
          title: "Packaging & Logistics",
          text: "Count on safe handling, efficient distribution, sufficient gateway, and on-time shipment across markets.",
        },
        {
          position: "right",
          icon: <GiGlowingHands />,
          title: "Delivery & Support",
          text: "Providing technical assistance, knowledge support, and after-sales service to sustain performance and uptime.",
        },
      ]}
      whyChoose={{
        title: "Why Choose WRO for Sourcing",
        desc: "At WRO Group, sourcing is built on trust, precision, and measurable efficiency. As an established Industrial Systems and Solutions provider and electronic components distributor, we go beyond procurement. We deliver end-to-end solutions that optimize performance and ensure compliance across industries.",
        items: [
          {
            position: "left",
            number: "01",
            title: "Global Supplier Access",
            text: "Being a global sourcing company, we connect you with certified manufacturers and distributors across Asia, Europe and the Middle East, ensuring consistent product quality, timely availability, and competitive pricing. Our vast global sourcing network guarantees flexibility and reliability tailored to your industry’s specific needs.",
          },
          {
            position: "middle",
            number: "02",
            title: "Guaranteed Quality & Compliance",
            text: "Every sourced item is rigorously inspected and certified to meet ISO, CE, and international quality standards. We prioritize safety, performance, and reliability, ensuring your equipment meets regulatory requirements and supports sustainable operations across industrial, electronic, and automotive applications.",
          },
          {
            position: "right",
            number: "03",
            title: "Full Process Management",
            text: "From procurement analytics and supplier evaluation to logistics coordination and post-delivery support, as your Industrial Systems and Solutions provider, we oversee every stage of the sourcing process. Our structured approach ensures transparency, efficiency, and seamless execution, minimizing risks and optimizing outcomes for every client engagement.",
          },
        ],
      }}
      whyMatters={{
        title: "Why Sourcing Matters",
        desc: "In today’s fast-paced industrial ecosystem, sourcing is more than price. It’s about performance, reliability, and innovation. Strategic sourcing reduces downtime, enhances quality, and strengthens your competitive edge. WRO Group’s industrial maintenance services and supply chain management solutions integrate technology and expertise to help your business achieve operational excellence and long-term growth.",
        img: WhySourcingMatters,
        alt: "Why Sourcing Matters",
        progressBars: [
          { title: "Cost Reduction", percent: "40%", width: "40%" },
          {
            title: "Operational Speed Increment",
            percent: "33%",
            width: "33%",
          },
          {
            title: "Equipment Lifespan Improvement",
            percent: "30%",
            width: "30%",
          },
        ],
      }}
      process={{
        title: "Our Process",
        desc: "As a trusted global sourcing company, our sourcing framework ensures transparency, speed, and precision; delivering globally sourced products that perfectly match your requirements.",
        steps: [
          {
            position: "left",
            color: "yellow",
            title: "Discovery",
            text: "We begin by analyzing your operational objectives, budget expectations, and technical needs to define sourcing priorities. Our experts collaborate with your team to identify key performance metrics and opportunities for cost efficiency, ensuring every sourcing strategy is tailored to your business goals.",
          },
          {
            position: "right",
            color: "black",
            title: "Matching",
            text: "Leveraging our global network, we identify, evaluate, and verify top-tier manufacturers and distributors to deliver the best-fit solutions. Each supplier undergoes a rigorous assessment for quality, reliability, and compliance, ensuring consistent product performance and long-term partnerships.",
          },
          {
            position: "left",
            color: "black",
            title: "Procurement",
            text: "We handle every step of the procurement process, from pricing negotiations and contract management to quality control and compliance verification. Our integrated systems ensure all sourced components meet global standards, delivering reliability and cost-effectiveness at every stage.",
          },
          {
            position: "right",
            color: "yellow",
            title: "Logistics",
            text: "Our logistics solutions are designed for accuracy, speed, and visibility. With end-to-end tracking, customs support, and post-delivery performance monitoring, we guarantee timely delivery and ongoing support to maintain peak operational efficiency.",
          },
        ],
      }}
    />
  );
};

export default Sourcing;
