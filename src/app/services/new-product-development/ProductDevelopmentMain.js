import React from "react";
import SourcingPage from "../services";
import OurStrategicSourcingApproach from "../../assests/Our Product Development Framework.webp";
import WhySourcingMatters from "../../assests/Why Product Development Matters.webp";
import { FaMedal } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineOnDeviceTraining } from "react-icons/md";
import { HiClipboardDocumentCheck } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { GiGlowingHands } from "react-icons/gi";

const Sourcing = () => {
  return (
    <SourcingPage
      className={"product-development"}
      banner={{
        title: "Product Development",
        desc: "Our new product development consulting services help manufacturers and industrial clients transform concepts into market-ready solutions.",
        breadcrumb: [
          { label: "Services", href: "/services" },
          { label: "New Product Development" },
        ],
      }}
      smartSourcing={{
        title: "Smart Design. Reliable Execution.",
        desc: "From concept to commercialization, we support every stage of development with precision and purpose. Our experts combine advanced engineering, material science, and supply chain management solutions to create products that meet the highest standards of performance and compliance. ",
        leftImg: OurStrategicSourcingApproach,
        leftAlt: "Our Product Development Framework",
        rightTitle: "Our Product Development Framework",
        rightDesc:
          "Innovation demands structure. WRO Group’s development framework integrates design thinking, technical excellence, and market intelligence to bring your ideas to life. By aligning product goals with real market needs, we minimize risks, improve cost-efficiency, and accelerate your path from prototype to production. Our product development consulting includes ideation, feasibility studies, engineering design, prototyping, testing, and launch management. We ensure every step delivers measurable value.",
      }}
      boxes={[
        {
          position: "left",
          icon: <FaMedal />,
          title: "Concept Development",
          text: "We transform initial ideas into viable product concepts supported by rigorous market research.",
        },
        {
          position: "middle",
          icon: <IoDocumentText />,
          title: "Design and Simulation",
          text: "Our experts use advanced digital tools to create and test detailed, performance-optimized industrial blueprints.",
        },
        {
          position: "right",
          icon: <MdOutlineOnDeviceTraining />,
          title: "Prototype Building and Testing",
          text: "We construct near real time functional prototypes, subjecting them to real-world stress tests for validation.",
        },

        {
          position: "left",
          icon: <FaSearch />,
          title: "Material Sourcing",
          text: "Our vast international network identifies certified, high-quality industrial materials across continents immediately.",
        },
        {
          position: "middle",
          icon: <GiGlowingHands />,
          title: "Manufacturing Partner",
          text: "We select and audit certified manufacturing facilities, guaranteeing supreme quality control and process integrity.",
        },
        {
          position: "right",
          icon: <HiClipboardDocumentCheck />,
          title: "Supply Chain Management Solutions",
          text: "We establish efficient logistics channels to ensure reliable material flow from the very beginning.",
        },
        {
          position: "left",
          icon: <HiClipboardDocumentCheck />,
          title: "Lifecycle Management",
          text: "We optimize product performance post-launch, driving cost reductions and sustained efficiency over time.",
        },
      ]}
      whyChoose={{
        title: "Why Choose WRO Group for Product Development",
        desc: "WRO Group combines innovation, precision, and partnership to help clients launch products that perform and endure. Our global reach and multidisciplinary expertise make us the preferred industrial equipment supplier and electronic components distributor for forward-looking companies.",
        items: [
          {
            position: "left",
            number: "01",
            title: "End-to-End Support",
            text: "We provide comprehensive support spanning the entire innovation cycle, from initial idea validation and concept refinement through to successful market launch and post-launch optimization.",
          },
          {
            position: "middle",
            number: "02",
            title: "Global Supplier Access",
            text: "Our direct connections to certified manufacturers and leading engineering partners across Asia, Europe and the Middle East ensure unparalleled access to essential resources and expertise.",
          },
          {
            position: "right",
            number: "03",
            title: "Proven Track Record",
            text: "With over 4 years of success, we have efficiently guided clients across the industrial and automotive sectors, helping them consistently bring profitable, innovative technology to market.",
          },
        ],
      }}
      whyMatters={{
        title: "Why Product Development Matters",
        desc: "In today’s competitive industrial environment, continuous innovation defines market leadership. Effective product development enhances competitiveness, sustainability, and resilience. This enables businesses to adapt to evolving technologies and global demands. As a trusted industrial equipment supplier and consulting partner, WRO Group empowers your teams to innovate with confidence and deliver results that stand the test of time.",
        img: WhySourcingMatters,
        alt: "Why Sourcing Matters",
        progressBars: [
          {
            title: "Prototype-to-Production Accuracy",
            percent: "95%",
            width: "95%",
          },
          { title: "Innovation Success Rate", percent: "60%", width: "60%" },
          { title: "Time-to-Market Reduction", percent: "40%", width: "40%" },
        ],
      }}
      process={{
        title: "Our Development Process",
        desc: "Our product development consulting process blends creativity with disciplined execution, ensuring every project meets the highest industry standards. Each phase is built around collaboration, transparency, and performance excellence.",
        steps: [
          {
            position: "left",
            color: "yellow",
            title: "Ideation & Research",
            text: "We start by identifying key market opportunities and rigorously defining your innovation goals through comprehensive technological and competitive research.",
          },
          {
            position: "right",
            color: "black",
            title: "Design & Engineering",
            text: "Our team creates detailed functional specifications and advanced 3D models, using specialized engineering and simulation tools to optimize performance parameters.",
          },
          {
            position: "left",
            color: "black",
            title: "Prototyping & Validation",
            text: "We develop functional, working prototypes and subject them to rigorous performance testing and validation under challenging, real-world operational conditions.",
          },
          {
            position: "right",
            color: "yellow",
            title: "Production & Launch",
            text: "We coordinate and manage the entire manufacturing process, including supplier management, quality control, and strategic logistics for a smooth product rollout.",
          },
        ],
      }}
    />
  );
};

export default Sourcing;
