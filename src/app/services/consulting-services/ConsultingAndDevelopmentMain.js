import React from "react";
import SourcingPage from "../services";
import OurStrategicSourcingApproach from "../../assests/Our Strategic Consulting Approach.webp";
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
      className={"consulting-and-development"}
      banner={{
        title: "Consulting & Development",
        desc: "At WRO Group, we go beyond distribution and sourcing, we deliver the insights and strategies that drive measurable results.",
        breadcrumb: [
          { label: "Services", href: "/services" },
          { label: "Consulting Services" },
        ],
      }}
      smartSourcing={{
        title: "Smart Consulting, Sustainable Results",
        desc: "Our team of seasoned experts partners with clients to identify inefficiencies, evaluate risks, and design tailored strategies that align technology with long-term business goals. Whether it’s optimizing supply chain management solutions, upgrading automation systems, or guiding new product development consulting, WRO Group combines analytical precision with industry insight to achieve superior outcomes.",
        leftImg: OurStrategicSourcingApproach,
        leftAlt: "Our Strategic Consulting Approach",
        rightTitle: "Our Strategic Consulting Approach",
        rightDesc:
          "We believe consulting should lead to actionable impact. WRO Group’s consulting framework integrates technical expertise, financial analysis, and on-the-ground market intelligence to provide a holistic solution for every client. Our core offering is product development consulting, where our experts work across the entire lifecycle, from assessment and planning to execution and continuous improvement, ensuring every engagement delivers tangible, sustainable value for your industrial needs.",
      }}
      boxes={[
        {
          position: "left",
          icon: <FaMedal />,
          title: "Operational Efficiency",
          text: "We fine-tune processes and systems to boost productivity and minimize industrial waste dramatically.",
        },
        {
          position: "middle",
          icon: <IoDocumentText />,
          title: "Lifecycle Planning",
          text: "Protecting your assets and artifacts maximizes operational uptime and extends equipment longevity reliably.",
        },
        {
          position: "right",
          icon: <MdOutlineOnDeviceTraining />,
          title: "Supply Chain Solutions",
          text: "We forge reliable, transparent, networks that guarantee continuous component availability and quality.",
        },
        {
          position: "left",
          icon: <HiClipboardDocumentCheck />,
          title: "Product Development Consulting",
          text: "Translate innovative ideas into viable, market-ready. cost effective industrial systems swiftly and expertly.",
        },
        {
          position: "middle",
          icon: <FaSearch />,
          title: "Market Analysis and Expansion",
          text: "Our intelligence provides a clear roadmap for your profitable international market expansion strategy.",
        },
        {
          position: "right",
          icon: <GiGlowingHands />,
          title: "Digital Transformation",
          text: "Implementing smart technology solutions future-proofs your business for sustained competitive growth.",
        },
      ]}
      whyChoose={{
        title: "Why Choose WRO Group for Consulting",
        desc: "Our consulting division is built on the same values that drive our global sourcing and distribution operations; precision, reliability, and partnership. Clients choose us as their global sourcing company because we combine international experience with regional insight, ensuring strategies are both innovative and realistic. We deliver clarity, reduce complexity, and create measurable growth opportunities.",
        items: [
          {
            position: "left",
            number: "01",
            title: "Global Market Knowledge",
            text: "Leverage our decades of collective expertise and profound knowledge across diverse industrial sectors and global geographies to inform your critical business decisions.",
          },
          {
            position: "middle",
            number: "02",
            title: "Tailored Solutions",
            text: "We analyze your unique operational challenges and core business goals to design specialized, adaptive strategies, ensuring every solution delivers maximum client value.",
          },
          {
            position: "right",
            number: "03",
            title: "End-to-End Support",
            text: "Our commitment extends from the initial needs assessment and strategic planning through hands-on implementation, ensuring seamless, expert involvement every step of the way.",
          },
        ],
      }}
      whyMatters={{
        title: "Why Consulting Matters",
        desc: "In fast-evolving industries, expert consulting is the difference between reacting to change and leading it. Through strategic planning and advanced analytics, our consultants enable clients to modernize systems, lower operational costs, and unlock new revenue streams. We bring the deep sector knowledge of an industrial equipment supplier with the forward-thinking agility of a tech-driven enterprise.",
        img: WhySourcingMatters,
        alt: "Why Sourcing Matters",
        progressBars: [
          { title: "Client Satisfaction Index", percent: "90%", width: "90%" },
          {
            title: "Process Optimization Succes",
            percent: "42%",
            width: "42%",
          },
          {
            title: "Operational Efficiency Gain",
            percent: "37%",
            width: "37%",
          },
        ],
      }}
      process={{
        title: "Our Consulting Process",
        desc: "Our consulting process is designed to deliver clarity, confidence, and long-term value. Each phase focuses on collaboration, insight, and measurable progress toward your strategic objectives.",
        steps: [
          {
            position: "left",
            color: "yellow",
            title: "Discovery",
            text: "We initiate by deeply understanding your specific operational goals, identifying current technological gaps, and analyzing your most pressing industrial and market challenges.",
          },
          {
            position: "right",
            color: "black",
            title: "Assessment",
            text: "Our team conducts in-depth technical evaluations and comprehensive market assessments to generate an accurate, data-backed foundation for strategic decision-making.",
          },
          {
            position: "left",
            color: "black",
            title: "Strategy Development",
            text: "Based on our findings, we collaboratively design clear, data-backed, and actionable plans, ensuring the strategy directly supports your long-term growth objectives.",
          },
          {
            position: "right",
            color: "yellow",
            title: "Implementation & Review",
            text: "We support the execution of the new strategy, meticulously monitor results in real-time, and continuously optimize performance for sustainable improvement and value delivery",
          },
        ],
      }}
    />
  );
};

export default Sourcing;
