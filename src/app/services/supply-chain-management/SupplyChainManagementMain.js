import React from "react";
import SourcingPage from "../services";
import OurStrategicSourcingApproach from "../../assests/Our Strategic Supply Chain Approach.webp";
import WhySourcingMatters from "../../assests/Why Supply Chain Optimization Matters.webp";
import { FaMedal } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineOnDeviceTraining } from "react-icons/md";
import { HiClipboardDocumentCheck } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { GiGlowingHands } from "react-icons/gi";

const Sourcing = () => {
  return (
    <SourcingPage
      className={"supply-chain-management"}
      banner={{
        title: "Supply Chain Management",
        desc: "We specialize in end-to-end supply chain management solutions for industrial, electronics, and automotive sectors.",
        breadcrumb: [
          { label: "Services", href: "/services" },
          { label: "Supply Chain Management" },
        ],
      }}
      smartSourcing={{
        title: "Intelligent Solutions for a Complex World",
        desc: "In a rapidly evolving industrial landscape, managing global logistics, procurement, and inventory requires precision and insight. WRO Group provides a seamless integration of technology, strategy, and execution to optimize cost, time, and quality across the entire supply chain. From vendor selection to last-mile delivery, we ensure every process aligns with your business objectives and operational standards.",
        leftImg: OurStrategicSourcingApproach,
        leftAlt: "Our Strategic Supply Chain Approach",
        rightTitle: "Our Strategic Supply Chain Approach",
        rightDesc:
          "Our approach combines data-driven analytics, supplier collaboration, and performance monitoring to ensure your operations run efficiently and predictably. We analyze your existing systems, identify bottlenecks, and implement tailored strategies that enhance productivity and lower total ownership costs. As a global sourcing company with a presence across Asia, Europe and the Middle East WRO Group bridges global networks with local execution for unmatched operational reliability.",
      }}
      boxes={[
        {
          position: "left",
          icon: <FaMedal />,
          title: "Procurement Management",
          text: "Strategic sourcing and optimizing all key supplier relationships for better terms.",
        },
        {
          position: "middle",
          icon: <IoDocumentText />,
          title: "Inventory Planning",
          text: "Accurate demand forecasting, stock level control, and cost optimization simultaneously.",
        },
        {
          position: "right",
          icon: <MdOutlineOnDeviceTraining />,
          title: "Logistics Coordination",
          text: "Full, end-to-end transportation, warehousing, and global freight management services.",
        },
        {
          position: "left",
          icon: <HiClipboardDocumentCheck />,
          title: "Supplier Quality Audits",
          text: "Rigorous verification ensures quality, reliability, and full compliance across every vendor.",
        },
        {
          position: "middle",
          icon: <FaSearch />,
          title: "Risk & Compliance Management",
          text: "We actively mitigate disruptions, ensuring your critical supply chain continuity and security.",
        },
        {
          position: "right",
          icon: <GiGlowingHands />,
          title: "Technology Integration",
          text: "Digital tools provide enhanced visibility, precise traceability, and accurate supply chain data.",
        },
      ]}
      whyChoose={{
        title: "Why Choose WRO Group for Supply Chain Management",
        desc: "At WRO Group, we understand that efficiency isn’t just about moving goods. It’s about moving your business forward. Our team combines strategic insight with practical know-how, helping you achieve greater reliability, flexibility, and profitability across your operations.",
        items: [
          {
            position: "left",
            number: "01",
            title: "Global Supplier Access",
            text: "We ensure quality and consistency by utilizing a carefully vetted and trusted global network of certified manufacturers and electronic components distributor partners for all your needs.",
          },
          {
            position: "middle",
            number: "02",
            title: "Tailored Strategies",
            text: "Every solution is precisely designed around your specific industry, operational scale, and unique logistical needs, ensuring maximum efficiency and minimal waste",
          },
          {
            position: "right",
            number: "03",
            title: "End-to-End Transparency",
            text: "We provide real-time visibility and detailed performance tracking across all supply chain activities, guaranteeing complete control and data accuracy from source to delivery.",
          },
        ],
      }}
      whyMatters={{
        title: "Why Supply Chain Optimization Matters",
        desc: "Modern industry demands more than just procurement. It requires collaboration, speed, and adaptability. An optimized supply chain strengthens your market position by reducing costs, improving response times, and increasing reliability. WRO Group’s supply chain management solutions empower clients to scale sustainably while maintaining the highest standards of quality and service.",
        img: WhySourcingMatters,
        alt: "Why Sourcing Matters",
        progressBars: [
          {
            title: "Delivery Efficiency Improvement",
            percent: "45%",
            width: "45%",
          },
          { title: "Inventory Optimization", percent: "35%", width: "35%" },
          { title: "Downtime Reduction", percent: "28%", width: "28%" },
        ],
      }}
      process={{
        title: "Our Supply Chain Process",
        desc: "We follow a structured, results-oriented process that enhances efficiency and delivers measurable outcomes. Each stage is designed to minimize risk, maximize savings, and ensure seamless coordination across all touchpoints",
        steps: [
          {
            position: "left",
            color: "yellow",
            title: "Analysis & Planning",
            text: "We analyze operational needs, demand cycles, and business goals to develop a robust strategic plan. Our experts use data-driven insights to forecast requirements and design efficient supply chain models that minimize risks and delays.",
          },
          {
            position: "right",
            color: "black",
            title: "Supplier Alignment",
            text: "We identify, qualify, and onboard high-quality vendors with consistent production and quality standards globally. By building trusted partnerships, we ensure transparency, reliability, and ethical sourcing across every stage of the supply chain.",
          },
          {
            position: "left",
            color: "black",
            title: "ProcurementImplementation & Coordination",
            text: "We precisely execute sourcing, logistics, and inventory strategies, coordinating all steps for seamless flow. Every process is closely monitored to maintain cost efficiency, ensure timely delivery, and adapt swiftly to changing market conditions.",
          },
          {
            position: "right",
            color: "yellow",
            title: "Performance Review",
            text: "We continuously monitor results, optimize systems, and review performance for sustainable supply chain improvement. Through regular audits and analytics, we drive continuous enhancement in quality, cost control, and operational agility.",
          },
        ],
      }}
    />
  );
};

export default Sourcing;
