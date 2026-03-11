import React from "react";
import SourcingPage from "../services";
import OurStrategicSourcingApproach from "../../assests/Our Strategic Maintenance & Upgrade Approach.webp";
import WhySourcingMatters from "../../assests/Why Maintenance Matters.webp";
import { FaMedal } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineOnDeviceTraining } from "react-icons/md";
import { HiClipboardDocumentCheck } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { GiGlowingHands } from "react-icons/gi";

const Sourcing = () => {
  return (
    <SourcingPage
      className={"maintenance-and-upgrade"}
      banner={{
        title: "Maintenance & Upgrade",
        desc: "Our industrial maintenance services extend asset lifespan, improve reliability, and enhance operational efficiency.",
        breadcrumb: [
          { label: "Services", href: "/services" },
          { label: "Maintenance & Upgrades" },
        ],
      }}
      smartSourcing={{
        title: "Smarter Maintenance for a Competitive Edge",
        desc: "Unplanned downtime and outdated systems can cost more than lost production. They can slow innovation and erode customer trust. That’s why WRO Group delivers comprehensive, technology-driven maintenance programs that prevent failures before they happen. From industrial automation systems to large-scale mechanical infrastructure, our experts ensure every asset operates safely, efficiently, and in compliance with global standards.",
        leftImg: OurStrategicSourcingApproach,
        leftAlt: "Our Strategic Maintenance & Upgrade Approach",
        rightTitle: "Our Strategic Maintenance & Upgrade Approach",
        rightDesc:
          "Our industrial maintenance services integrate preventive care, data analytics, and engineering expertise to ensure long-term system stability. We assess your current equipment, identify improvement areas, and implement cost-effective solutions that enhance performance while reducing lifecycle costs. Whether you need a one-time upgrade or full maintenance outsourcing, WRO Group delivers precision, transparency, and measurable value.",
      }}
      boxes={[
        {
          position: "left",
          icon: <FaMedal />,
          title: "Preventive Maintenance",
          text: "Scheduled inspections and predictive diagnostics to prevent equipment failure.",
        },
        {
          position: "middle",
          icon: <IoDocumentText />,
          title: "System Upgrades",
          text: "Hardware and software modernization for improved performance and energy efficiency",
        },
        {
          position: "right",
          icon: <MdOutlineOnDeviceTraining />,
          title: "Repair & Replacement",
          text: "OEM-grade parts and expert service for all industrial, electronic, and automotive systems.",
        },
        {
          position: "left",
          icon: <HiClipboardDocumentCheck />,
          title: "Performance Optimization",
          text: "Real-time monitoring and calibration for improved productivity and reduced waste.",
        },
        {
          position: "middle",
          icon: <FaSearch />,
          title: "Lifecycle Management",
          text: "Long-term maintenance strategies to extend the lifespan of critical assets.",
        },
        {
          position: "right",
          icon: <GiGlowingHands />,
          title: "Automation Enhancements",
          text: "Upgrading legacy systems to modern industrial automation standards.",
        },
      ]}
      whyChoose={{
        title: "Why Choose WRO Group for Maintenance & Upgrades",
        desc: "Our clients trust WRO Group because we combine technical expertise with global sourcing strength. As a leading industrial equipment supplier and electronic components distributor, we offer genuine parts, advanced diagnostics, and certified technicians all under one trusted network. ",
        items: [
          {
            position: "left",
            number: "01",
            title: "Proven Expertise",
            text: "Leverage over four years of specialized experience successfully supporting complex industrial, electronic components distributor, and automotive systems worldwide with reliability and precision.",
          },
          {
            position: "middle",
            number: "02",
            title: "Global Reach",
            text: "We provide reliable access to critical OEM components and a vetted network of certified service partners across Asia, Europe and the Middle East, ensuring swift support.",
          },
          {
            position: "right",
            number: "03",
            title: "End-to-End Solutions",
            text: "Our coverage is comprehensive, ranging from preventative diagnostics and scheduled maintenance to full system retrofits and complex equipment upgrades for total peace of mind.",
          },
        ],
      }}
      whyMatters={{
        title: "Why Maintenance Matters",
        desc: "Maintenance is more than just repair. It’s risk prevention, cost control, and performance assurance. Regular servicing and timely upgrades protect your investments, reduce operating costs, and help you meet demanding production schedules. With WRO Group’s industrial maintenance services, clients benefit from greater uptime, lower total cost of ownership, and sustained equipment reliability.",
        img: WhySourcingMatters,
        alt: "Why Sourcing Matters",
        progressBars: [
          { title: "System Uptime", percent: "97%", width: "97%" },
          {
            title: "System Reliability Increase",
            percent: "50%",
            width: "50%",
          },
          { title: "Maintenance Cost Reduction", percent: "32%", width: "32%" },
        ],
      }}
      process={{
        title: "Our Maintenance Process",
        desc: "Our process ensures efficiency, transparency, and measurable improvement at every step. We combine human expertise with digital precision to deliver superior industrial maintenance services.",
        steps: [
          {
            position: "left",
            color: "yellow",
            title: "Assessment",
            text: "Evaluate system condition, performance history, and immediate and future industrial maintenance service needs. Our specialists conduct detailed diagnostics to identify inefficiencies and potential risks before they impact operations.",
          },
          {
            position: "right",
            color: "black",
            title: "Planning",
            text: "Develop a customized maintenance schedule, service roadmap, and equipment upgrade strategy. We align every plan with your production goals and budget to ensure minimal downtime and long-term reliability.",
          },
          {
            position: "left",
            color: "black",
            title: "Execution",
            text: "Perform necessary maintenance, precise component replacement, or system retrofitting using certified parts. Our skilled teams follow global quality standards, ensuring safe, efficient, and lasting performance improvements.",
          },
          {
            position: "right",
            color: "yellow",
            title: "Monitoring & Optimization",
            text: "Track performance results, fine-tune systems, and plan proactive continuous improvements strategically. By leveraging real-time data and predictive analytics, we help extend equipment lifespan and maintain peak efficiency.",
          },
        ],
      }}
    />
  );
};

export default Sourcing;
