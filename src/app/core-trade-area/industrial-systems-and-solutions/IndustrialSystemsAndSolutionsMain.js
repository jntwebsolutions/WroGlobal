import React from "react";
import { FaMedal } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineOnDeviceTraining } from "react-icons/md";
import { HiClipboardDocumentCheck } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { GiGlowingHands } from "react-icons/gi";
import IndustrialPage from "../coreTradeArea";
import NextGen from "../../assests/Next-Gen Industrial Solutions.webp";
import DependableLeft from "../../assests/Dependable Equipment Services-left.webp";
import DependableRight from "../../assests/Dependable Equipment Services-right.webp";
import completeequipmentsolutions from "../../assests/Complete Equipment Solutions for Modern Businesses.webp";
import advancedtechnologyautomation from "../../assests/Advanced Technology & Automation.webp";
import IndustrialSystemsPageBannerImage from "../../assests/industrial-systems-and-solutions-bg.webp";
const IndustrialSystemsPage = () => {
  return (
    <IndustrialPage
      className="industrial-systems-and-solutions"
      bannerTitle="Industrial Systems and Solutions"
      bannerDesc="As a trusted Industrial Systems and Solutions provider, WRO Group
      delivers comprehensive sourcing, maintenance, and automation
      solutions designed to empower modern industries."
      image={IndustrialSystemsPageBannerImage}
      breadcrumb={[
        { label: "Core Trade Area", href: "/core-trade-area" },
        { label: "Industrial Systems and Solutions" },
      ]}
      nextGen={{
        img: NextGen,
        alt: "Next-Gen Industrial Solutions",
        title: "Next-Gen Industrial Solutions",
        desc: (
          <>
            At WRO Group, we deliver cutting-edge industrial equipment and
            process engineering solutions that redefine performance and
            productivity. As a global sourcing company, we cover everything from
            heavy machinery sourcing to automated system integration, supported
            by a strong global sourcing network and expert technical teams. By
            combining innovation with reliability, we help our partners enhance
            output, streamline operations, and ensure compliance with global
            industry benchmarks.
            <br />
            <br />
            We offer project-based support, tailored procurement plans, and
            lifecycle management for all critical equipment needs. From
            manufacturing to infrastructure, our next-gen solutions enable
            industries to achieve operational excellence and long-term
            sustainability.
          </>
        ),
        btnText: "Contact Us",
        btnLink: "/contact-us",
      }}
      dependable={{
        title: "Steadfast Equipment Services",
        desc: "Dependability defines every service we deliver. Our dedicated  teams provide industrial maintenance services, repair coordination, and equipment upgrades to ensure continuous performance across complex operations. We prioritize uptime, energy efficiency, and reliability through preventive maintenance, real-time monitoring, and sustainable asset management practices.",
        leftImg: DependableLeft,
        rightImg: DependableRight,
        benefits: [
          "Enhanced operational reliability",
          "Reduced downtime",
          "Improved productivity",
          "Extended equipment lifespan",
        ],
      }}
      completeSolutions={{
        title: "Smart Equipment Solutions for Modern Industry",
        img: completeequipmentsolutions,
        alt: "Complete Equipment Solutions",
        descs: [
          `At WRO Group, we are a start-to-finish Industrial Systems and Solutions provider
           committed to offering technical support to meet the growing demands of today’s
           industries. From heavy-duty manufacturing to precision production environments,
           we integrate advanced technologies and trusted partnerships to deliver complete,
           turnkey solutions.`,
          `Our multi-sector expertise allows us to serve clients in construction, energy,
           manufacturing, and logistics; offering custom-engineered solutions that meet
           international compliance and performance standards.`,
        ],

        boxes: [
          {
            title: "End-to-End Supply Capability",
            text: "From sourcing and installation to industrial maintenance services, we ensure seamless industrial performance and reliability.",
          },
          {
            title: "Industry-Specific Expertise",
            text: "WRO Group delivers tailored solutions and technical support across manufacturing, construction, energy, and transportation industries.",
          },
          {
            title: "Quality You Can Trust",
            text: "Every product undergoes rigorous testing to meet global standards of safety, reliability, and efficiency.",
          },
          {
            title: "Global Sourcing Assurance",
            text: "Partnering with trusted manufacturers worldwide to provide consistent quality and secure supply chain reliability.",
          },
        ],
      }}
      advancedTech={{
        title: "Advanced Technology & Automation",
        intro:
          "Leveraging cutting-edge industrial automation and digital monitoring tools, WRO Group enables industries to achieve higher levels of precision, safety, and control.",

        img: advancedtechnologyautomation,
        alt: "Advanced Technology & Automation",
        descs: [
          "Our industrial automation in Asia/Europe/Middle East is designed to optimize workflows, enhance machine reliability, and drive cost-efficient scalability across manufacturing plants and production facilities. We design automation strategies that align with each client’s operational goals. This improves precision, reduces downtime, and enables real-time data insights for sustainable, technology-driven industrial growth.",
          "Our intelligent automation solutions not only streamline production but also empower businesses to adapt to changing market demands. By combining cutting-edge technologies with our deep industrial automation expertise, WRO Group helps clients achieve higher output, improved safety standards, and long-term operational resilience.",
        ],

        points: [
          "Enhanced process accuracy for consistent, reliable production outcomes.",
          "Predictive maintenance minimizes downtime and extends equipment lifespan.",
          "Reduced energy consumption improves cost efficiency and sustainability.",
          "Intelligent systems adapt for flexible, future-ready industrial performance.",
        ],
      }}
      globalSafety={{
        title: "Global Safety & Regulatory Standards",
        intro:
          "WRO Group ensures every piece of industrial equipment and service complies with rigorous global safety and regulatory frameworks. Our certification process includes factory audits, technical documentation, and environmental impact assessments to uphold international standards and customer confidence.",

        boxes: [
          {
            className: "left col-md-4",
            icon: <FaMedal />,
            title: "Certified Equipment",
            text: "All products are sourced, tested, and verified to meet globally recognized industrial performance and safety standards.",
          },
          {
            className: "middle col-md-4",
            icon: <IoDocumentText />,
            title: "Regulatory Compliance",
            text: "Full adherence to ISO, CE, and other industry-specific certifications ensuring global market readiness and reliability.",
          },
          {
            className: "right col-md-4",
            icon: <MdOutlineOnDeviceTraining />,
            title: "Operator Training",
            text: "Comprehensive on-site and remote programs that equip operational teams with essential safety and efficiency skills.",
          },
          {
            className: "left col-md-4",
            icon: <HiClipboardDocumentCheck />,
            title: "Documentation & Audits",
            text: "Detailed technical reports and certifications designed to meet international compliance and audit documentation requirements.",
          },
          {
            className: "middle col-md-4",
            icon: <FaSearch />,
            title: "Routine Inspections",
            text: "Scheduled maintenance and in-depth quality checks that ensure consistent equipment performance and regulatory compliance.",
          },
          {
            className: "right col-md-4",
            icon: <GiGlowingHands />,
            title: "Sustainable Practices",
            text: "Dedicated to reducing carbon emissions and advancing eco-efficient technologies for a cleaner industrial future.",
          },
        ],
      }}
    />
  );
};

export default IndustrialSystemsPage;
