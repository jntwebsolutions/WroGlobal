import React from "react";
import IndustrialPage from "../coreTradeArea";
import NextGen from "../../assests/Driving the Future of Automotive & Mobility.webp";
import DependableLeft from "../../assests/Reliable Automotive Engineering Services-left.webp";
import DependableRight from "../../assests/Reliable Automotive Engineering Services-right.webp";
import completeequipmentsolutions from "../../assests/Comprehensive Mobility Solutions.webp";
import advancedtechnologyautomation from "../../assests/Technology, Data & Automation for the Road Ahead.webp";
import AutomotiveAndMobilityBannerImage from "../../assests/Automotive and Mobility banner.webp";
import { FaMedal } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineOnDeviceTraining } from "react-icons/md";
import { HiClipboardDocumentCheck } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { GiGlowingHands } from "react-icons/gi";

const AutomotiveAndMobility = () => {
  return (
    <IndustrialPage
      className="automotive-and-mobility-solutions"
      bannerTitle="Automotive & Mobility"
      bannerDesc="Powering the new era of intelligent transport with cutting-edge automotive systems solutions.."
      image={AutomotiveAndMobilityBannerImage}
      breadcrumb={[
        { label: "Core Trade Area", href: "/core-trade-area" },
        { label: "Automotive & Mobility" },
      ]}
      nextGen={{
        img: NextGen,
        alt: "Driving the Future of Automotive & Mobility",
        title: "Driving the Future of Automotive & Mobility",
        desc: (
          <>
            At WRO Group, we empower the automotive industry with cutting-edge
            automotive systems solutions and mobility technologies designed to
            meet the complex challenges of a rapidly evolving global market. As
            a trusted industrial equipment supplier and essential technology
            partner, we deliver innovation that is the foundation for enhanced
            performance, superior efficiency, and long-term sustainability.
            <br />
            <br />
            Our comprehensive solutions span critical areas, including vehicle
            electronics, advanced powertrain systems, intelligent mobility
            software, and reliable aftermarket components. By specializing in
            these areas, we enable businesses across Asia, Europe, and the
            Middle East and to not only stay competitive but to lead in the new
            era of intelligent transport.
          </>
        ),
        btnText: "Contact Us",
        btnLink: "/contact-us",
      }}
      dependable={{
        title: "Reliable Automotive Engineering Services",
        desc: "With over 4 years of expertise, WRO Group provides end-to-end support for automotive engineering, sourcing, and maintenance. We collaborate with OEMs, fleet operators, and mobility solution providers to deliver precision-engineered, cost-effective systems that meet international standards and market expectations.",
        leftImg: DependableLeft,
        rightImg: DependableRight,
        benefits: [
          "Improve vehicle efficiency and reliability",
          "Ensure safety and regulatory compliance",
          "Enhance operational visibility through data-driven systems",
          "Reduce lifecycle costs and downtime",
          "Support fleet modernization and sustainable mobility",
        ],
      }}
      completeSolutions={{
        title: "Comprehensive Mobility Solutions",
        img: completeequipmentsolutions,
        alt: "Complete Equipment Solutions",
        descs: [
          `Our automotive systems solutions combine advanced electronic controls, specialized sensors, and cutting-edge connectivity technologies to significantly optimize both performance and vehicle safety. WRO Group provides a full suite of services, from essential electric vehicle (EV) components to sophisticated telematics and intelligent fleet automation systems. We design truly scalable automotive systems solutions that are precisely engineered to meet the dynamic needs of future-ready mobility businesses across the world.`,
        ],

        boxes: [
          {
            title: "Electric & Hybrid Vehicle Systems ",
            text: "We supply critical components for next-generation EV and hybrid powertrain systems reliably.",
          },
          {
            title: "Smart Mobility & Fleet Management ",
            text: "Integrate intelligent systems for real-time monitoring, telematics, and efficient fleet optimization.",
          },
          {
            title: "Vehicle Electronics & Control Systems ",
            text: "Source and deliver advanced electronic controls and sensors essential for modern vehicle performance.",
          },
          {
            title: "Supply Chain & Aftermarket Solutions",
            text: "Providing a steady supply of spare parts and specialized components for maintenance and service globally.",
          },
        ],
      }}
      advancedTech={{
        title: "Technology, Data & Automation for the Road Ahead",
        // intro:
        //   "Leveraging cutting-edge industrial automation and digital monitoring tools, WRO Group enables industries to achieve higher levels of precision, safety, and control.",

        img: advancedtechnologyautomation,
        alt: "Advanced Technology & Automation",
        descs: [
          "As industries rapidly move toward digital transformation, WRO Group strategically bridges the gap between traditional mechanical engineering and cutting-edge digital intelligence. Our comprehensive industrial automation and data-driven mobility systems are explicitly designed to enable manufacturers and logistics providers to achieve real-time monitoring, predictive maintenance, and seamless system integration. This proactive approach not only significantly reduces operational expenditures but also ensures sustained efficiency and resilience. We empower you to master the complex demands of modern, connected industrial environments by leveraging data for continuous, intelligent decision-making.",
        ],

        points: [
          "Smart sensors and vehicle diagnostics",
          "Predictive analytics and telematics",
          "Integrated control and monitoring platforms",
          "IoT-based automation and data visibility",
          "Enhanced reliability and safety assurance",
        ],
      }}
      globalSafety={{
        title: "Global Standards & Sustainable Operations",
        intro:
          "WRO Group is a global sourcing company committed to sustainable, high-quality automotive solutions. We align with international standards for product safety, energy efficiency, and environmental responsibility. Our operations focus on ethical sourcing, precision manufacturing, and lifecycle support for all clients.",

        boxes: [
          {
            className: "left col-md-4",
            icon: <FaMedal />,
            title: "Certified Components & Systems ",
            text: "We only source industrial equipment that meets all official international safety and quality standards.",
          },
          {
            className: "middle col-md-4",
            icon: <IoDocumentText />,
            title: "International Quality Compliance ",
            text: "Rigorous verification ensures every component adheres to global industry-specific regulatory requirements consistently.",
          },
          {
            className: "right col-md-4",
            icon: <MdOutlineOnDeviceTraining />,
            title: "Operator & Technician Training ",
            text: "We provide comprehensive training to ensure personnel can safely and efficiently operate new industrial systems.",
          },
          {
            className: "left col-md-4",
            icon: <HiClipboardDocumentCheck />,
            title: "Preventive Maintenance & Documentation ",
            text: "Proactive service schedules and full technical documentation guarantee maximum system uptime and longevity.",
          },
          {
            className: "middle col-md-4",
            icon: <FaSearch />,
            title: "Environmentally Responsible Supply Chain ",
            text: "Our global sourcing company practices prioritize partners committed to sustainable and ethical operational standards.",
          },
        ],
      }}
    />
  );
};

export default AutomotiveAndMobility;
