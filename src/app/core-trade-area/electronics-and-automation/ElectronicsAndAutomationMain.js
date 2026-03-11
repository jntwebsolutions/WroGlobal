import React from "react";
import IndustrialPage from "../coreTradeArea";
import NextGen from "../../assests/Next-Gen Electronics & Automation Solutions.webp";
import DependableLeft from "../../assests//Dependable Automation Services-left.webp";
import DependableRight from "../../assests/Dependable Automation Services-right.webp";
import completeequipmentsolutions from "../../assests/Complete Technology Solutions for Modern Businesses.webp";
import advancedtechnologyautomation from "../../assests/Advanced Technology & Industrial Automation.webp";
import ElectronicsAndAutomationBannerImage from "../../assests/Electronics and Automation banner.webp";
import { FaMedal } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineOnDeviceTraining } from "react-icons/md";
import { HiClipboardDocumentCheck } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { GiGlowingHands } from "react-icons/gi";

const ElectronicsAndAutomation = () => {
  return (
    <IndustrialPage
      className="electronics-and-automation"
      bannerTitle="Electronics and Automation"
      bannerDesc="We deliver comprehensive sourcing, maintenance, and integration solutions for Electronics and Automation solutions."
      image={ElectronicsAndAutomationBannerImage}
      breadcrumb={[
        { label: "Core Trade Area", href: "/core-trade-area" },
        { label: "Electronics and Automation" },
      ]}
      nextGen={{
        img: NextGen,
        alt: "Next-Gen Electronics & Automation Solutions",
        title: "Next-Gen Electronics & Automation Solutions",
        desc: (
          <>
            At WRO Group, we deliver cutting-edge industrial automation and
            electronic solutions that empower modern industries to operate
            smarter, faster, and more efficiently. With over 4 years of
            expertise as a trusted industrial equipment supplier and electronic
            components distributor, we provide end-to-end systems that integrate
            seamlessly with your existing operations. We cater to everything
            from smart sensors and control panels to IoT-enabled monitoring and
            predictive maintenance platforms. Our goal is to help industries
            across Asia, Europe, and the Middle East achieve operational
            excellence through advanced technology and reliable engineering
            expertise.
          </>
        ),
        btnText: "Contact Us",
        btnLink: "/contact-us",
      }}
      dependable={{
        title: "Dependable Automation Services",
        desc: "As a global electronics and automation partner, WRO Group specializes in supplying and maintaining mission-critical systems that power industrial operations. We combine engineering know-how with advanced supply chain management solutions to deliver reliable, high-performance services tailored to your business. Our focus is on quality, precision, and sustainability. We ensure every solution meets global standards.",
        leftImg: DependableLeft,
        rightImg: DependableRight,
        benefits: [
          "Enhance operational efficiency",
          "Strengthen long-term system reliability",
          "Improve process visibility and control",
          "Reduce maintenance costs and downtime",
          "Support modernization and production scalability",
        ],
      }}
      completeSolutions={{
        title: "Complete Technology Solutions for Modern Businesses",
        img: completeequipmentsolutions,
        alt: "Complete Equipment Solutions",
        descs: [
          `From design and sourcing to installation and after-sales support, WRO Group offers a complete range of industrial automation and electronic component solutions for OEMs, distributors, and industrial clients. As a trusted global sourcing company, we work with global partners to ensure fast delivery, genuine parts, and world-class technical support.`,
        ],

        boxes: [
          {
            title: "End-to-End Sourcing & Supply ",
            text: "Seamlessly manage every step from procurement to final delivery.",
          },
          {
            title: "Industry-Specific Expertise",
            text: "Deep technical knowledge for your specialized industrial sector needs.",
          },
          {
            title: "Engineering You Can Trust ",
            text: "Reliable design and technical support ensures project success.",
          },
          {
            title: "Quality & Compliance Assurance ",
            text: "Every solution meets rigorous international performance and safety standards.",
          },
        ],
      }}
      advancedTech={{
        title: "Advanced Technology & Industrial Automation",
        intro:
          "Leverage our expertise to achieve the best results in the acquisition and implementation of new systems.",

        img: advancedtechnologyautomation,
        alt: "Advanced Technology & Automation",
        descs: [
          "WRO Group’s industrial automation solutions empower manufacturers to harness the power of data, connectivity, and intelligent control. We specialize in designing and implementing smart systems, ranging from advanced PLC units and collaborative robotics to comprehensive smart factory integrations.",
          "Our expertise ensures clients move strategically toward Industry 4.0 readiness by minimizing disruption, optimizing production workflows, and securing maximum return on investment (ROI). This forward-looking approach enhances competitiveness and prepares businesses for sustainable, high-volume manufacturing across all global markets.",
        ],

        points: [
          "System integration & process optimization",
          "Predictive maintenance & energy management",
          "Custom automation software for flexible control",
          "Remote monitoring and IoT-based analytics",
          "Strengthened operational safety and reliability",
        ],
      }}
      globalSafety={{
        title: "Global Safety & Compliance Standards",
        intro:
          "As an established global sourcing company, WRO Group adheres to international safety, performance, and environmental standards in every project. We partner only with certified manufacturers and implement rigorous testing to ensure product reliability and compliance.",

        boxes: [
          {
            className: "left col-md-4",
            icon: <FaMedal />,
            title: "Certified Equipment & Components ",
            text: "We only supply industrial parts that meet all international quality standards and certification.",
          },
          {
            className: "middle col-md-4",
            icon: <IoDocumentText />,
            title: "Regulatory Compliance & Documentation ",
            text: "Full, accurate documentation ensures every component meets all global customs and safety laws.",
          },
          {
            className: "right col-md-4",
            icon: <MdOutlineOnDeviceTraining />,
            title: "Operator Training & Support ",
            text: "We provide comprehensive training to ensure safe, efficient use of all new systems.",
          },
          {
            className: "left col-md-4",
            icon: <HiClipboardDocumentCheck />,
            title: "Routine Inspections & Quality Audits ",
            text: "Proactive checks guarantee equipment integrity and sustained high-level operational performance.",
          },
          {
            className: "middle col-md-4",
            icon: <FaSearch />,
            title: "Sustainable, Environmentally Responsible Practices ",
            text: "Scheduled maintenance and in-depth quality checks that ensure consistent equipment performance and regulatory compliance.",
          },
        ],
      }}
    />
  );
};

export default ElectronicsAndAutomation;
