import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";
import { AiFillTool } from "react-icons/ai";
import { GiChaingun } from "react-icons/gi";
import { GrVmMaintenance } from "react-icons/gr";
import { RiContactsLine } from "react-icons/ri";
import { PiHandCoinsBold } from "react-icons/pi";
import { FaHandshakeSimple } from "react-icons/fa6";
import { PiListChecksFill } from "react-icons/pi";
import { TbTruckDelivery } from "react-icons/tb";
import { MdSupportAgent } from "react-icons/md";
import CommonBanner from "../common/commonBanner";
import CTA from "../common/cta";
import ServiceBanner from "../../../public/assests/Services-bg.webp";
import TrustedPartnersBrands from "../common/trustedpartnersbrands";
import ExpertSolutions from "../assests/Powering Progress Through Expert Solutions.webp";
import StepbyStep from "../assests/Delivering Value, Step by Step.webp";
import ManufacturingFabrication from "../assests/Manufacturing & Fabrication.webp";
import OilGas from "../assests/Oil & Gas.webp";
import PowerGeneration from "../assests/Power Generation & Utilities.webp";
import RenewableEnergy from "../assests/Renewable Energy.webp";
import ChemicalPetrochemicalProcessing from "../assests/Chemical & Petrochemical Processing.webp";
import IndustrialAutomationRobotics from "../assests/Industrial Automation & Robotics.webp";
import SemiconductorChipManufacturing from "../assests/Semiconductor & Chip Manufacturing.webp";
import Telecommunications from "../assests/Telecommunications.webp";
import MedicalDevicesEquipment from "../assests/Medical Devices & Equipment.webp";
import AutomationControlSystems from "../assests/Automation & Control Systems.webp";
import DataCentersITInfrastructure from "../assests/Data Centers & IT Infrastructure.webp";
import ElectricVehicleSector from "../assests/Electric Vehicle (EV) Sector.webp";
import MarinePortOperations from "../assests/Marine & Port Operations.webp";
import SupplyChainLogisticsProviders from "../assests/Supply Chain & Logistics Providers.webp";
import RailMetroSystems from "../assests/Rail & Metro Systems.webp";
import "./style.css";
const page = () => {
  return (
    <>
      <div id="services">
        {/* COMMON BANNER */}
        <CommonBanner
          title="Services"
          description="Delivering expert industrial, electronic, and automobile equipment solutions to drive efficiency, innovation, and growth."
          image={ServiceBanner}
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Services", active: true },
          ]}
        />
        {/* EXPERT SOLUTIONS */}
        <section id="expert-solutions">
          <div className="container mobile-space-remove">
            <div className="row">
              <div className="col-md-6 left">
                <Image
                  src={ExpertSolutions}
                  alt="Powering Progress Through Expert Solutions"
                  title="Powering Progress Through Expert Solutions"
                ></Image>
              </div>
              <div className="col-md-6 right">
                <h2 className="main-head">
                  Powering Global Progress Through Expert Solutions
                </h2>
                <p className="textdesc">
                  At WRO Group, we redefine how industries grow and perform. As
                  a leading Industrial Systems and Solutions provider and
                  electronic components distributor, we provide end-to-end
                  services that empower organizations to achieve operational
                  excellence and sustainable progress.
                </p>
                <p className="textdesc">
                  Our capabilities span the entire value chain from global
                  sourcing and supply chain management solutions to industrial
                  maintenance and product development consulting. With over four
                  years of trusted expertise, we help clients across Asia,
                  Europe, and the Middle East and streamline operations, reduce
                  costs, and drive innovation.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* DRIVING GROWTH THROUGH QUALITY SERVICES */}
        <section id="driving-growth">
          <div className="container mobile-space-remove">
            <div className="row top-head">
              <h2 className="main-head">
                Empowering Growth Through Quality and Expertise
              </h2>
              <p className="textdesc">
                Every service we offer is built on precision, reliability, and
                performance. We combine technical knowledge with global
                experience to deliver value-driven results for every client,
                every time.
              </p>
            </div>
            <div className="row">
              <div className="col-lg-6 col-md-6 left">
                <div className="offer-box">
                  <div className="icon-box">
                    <div className="icon-box-icon">
                      <div className="icon">
                        <AiFillTool />
                      </div>
                    </div>
                    <div className="icon-box-content">
                      <h4>Sourcing & Procurement</h4>
                    </div>
                  </div>
                  <div className="content">
                    <p className="textdesc">
                      As a trusted global sourcing company, we connect clients
                      to high-quality equipment, components, and technologies
                      sourced from leading international manufacturers.
                    </p>
                    <ul>
                      <li>High-quality materials and equipment</li>
                      <li>Cost-effective solutions</li>
                      <li>Timely delivery</li>
                    </ul>
                    <Link href="/services/sourcing-and-procurement" className="common-btn">
                      Learn more
                      <span>
                        <GoArrowRight />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 right">
                <div className="offer-box">
                  <div className="icon-box">
                    <div className="icon-box-icon">
                      <div className="icon">
                        <GiChaingun />
                      </div>
                    </div>
                    <div className="icon-box-content">
                      <h4>Supply Chain Management</h4>
                    </div>
                  </div>
                  <div className="content">
                    <p className="textdesc">
                      We provide scalable supply chain management solutions that
                      optimize procurement, warehousing, logistics, and vendor
                      coordination.
                    </p>
                    <ul>
                      <li>Streamline procurement and operations</li>
                      <li>Reduce costs and improve efficiency</li>
                      <li>Tailored solutions for your business challenges</li>
                    </ul>
                    <Link
                      href="/services/supply-chain-management"
                      className="common-btn"
                    >
                      Learn more
                      <span>
                        <GoArrowRight />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 left">
                <div className="offer-box">
                  <div className="icon-box">
                    <div className="icon-box-icon">
                      <div className="icon">
                        <GrVmMaintenance />
                      </div>
                    </div>
                    <div className="icon-box-content">
                      <h4>Maintenance & Upgrades</h4>
                    </div>
                  </div>
                  <div className="content">
                    <p className="textdesc">
                      Our industrial maintenance services ensure equipment
                      reliability and extend operational life through preventive
                      care and modernization.
                    </p>
                    <ul>
                      <li>Regular maintenance to prevent downtime</li>
                      <li>Upgrades for better performance and efficiency</li>
                      <li>Technical support whenever you need it</li>
                    </ul>
                    <Link
                      href="/services/maintenance-and-upgrades"
                      className="common-btn"
                    >
                      Learn more
                      <span>
                        <GoArrowRight />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 right">
                <div className="offer-box">
                  <div className="icon-box">
                    <div className="icon-box-icon">
                      <div className="icon">
                        <RiContactsLine />
                      </div>
                    </div>
                    <div className="icon-box-content">
                      <h4>Consulting Services</h4>
                    </div>
                  </div>
                  <div className="content">
                    <p className="textdesc">
                      Our expert consultants deliver actionable strategies that
                      enhance productivity, efficiency, and sustainability.
                    </p>
                    <ul>
                      <li>
                        {" "}
                        Expert analytical insights for smarter decision making
                      </li>
                      <li>
                        Optimize processes and improve operational performance
                      </li>
                      <li>
                        Strategic guidance tailored to your business objectives
                      </li>
                    </ul>
                    <Link
                      href="/services/consulting-services"
                      className="common-btn"
                    >
                      Learn more
                      <span>
                        <GoArrowRight />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 left">
                <div className="offer-box">
                  <div className="icon-box">
                    <div className="icon-box-icon">
                      <div className="icon">
                        <PiHandCoinsBold />
                      </div>
                    </div>
                    <div className="icon-box-content">
                      <h4> New Product Development</h4>
                    </div>
                  </div>
                  <div className="content">
                    <p className="textdesc">
                      We provide full-cycle product development consulting,
                      helping clients transform concepts into commercially
                      successful products.
                    </p>
                    <ul>
                      <li>Concept design and feasibility analysis</li>
                      <li>Prototyping and quality testing</li>
                      <li>
                        Launch-ready solutions that meet industry standards
                      </li>
                    </ul>
                    <Link
                      href="/services/new-product-development"
                      className="common-btn"
                    >
                      Learn more
                      <span>
                        <GoArrowRight />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 right last-box">
                <div className="offer-box bgimg">
                  <h4>All-in-One Business Solutions</h4>
                  <p className="textdesc">
                    Our service portfolio is designed to evolve with your
                    business. Whether you are scaling up, entering new markets,
                    or modernizing existing operations. Partner with WRO Group
                    to accelerate your growth with globally recognized
                    expertise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* DELIVERING VALUE, STEP BY STEP */}
        <section id="step-by-step">
          <div className="container mobile-space-remove">
            <div className="row top-head">
              <h2 className="main-head">Delivering Value, Step by Step</h2>
              <p className="textdesc">
                At WRO Group, our service delivery framework ensures seamless
                coordination, measurable results, and long-term reliability.
                Every project follows a clear and transparent process designed
                to deliver maximum value.
              </p>
            </div>
            <div className="row">
              <div className="col-md-7 left">
                <Image
                  src={StepbyStep}
                  alt="Delivering Value, Step by Step"
                  title="Delivering Value, Step by Step"
                ></Image>
              </div>
              <div className="col-md-5 right">
                <div className="icon-box">
                  <div className="icon">
                    <div className="icon-inner">
                      <FaHandshakeSimple />
                    </div>
                  </div>
                  <div className="content">
                    <h3>Consult</h3>
                    <p>
                      We begin by understanding your operational challenges and
                      defining precise goals.
                    </p>
                  </div>
                </div>
                <div className="icon-box">
                  <div className="icon">
                    <div className="icon-inner">
                      <PiListChecksFill />
                    </div>
                  </div>
                  <div className="content">
                    <h3>Plan</h3>
                    <p>
                      Our specialists design a customized strategy aligned with
                      your objectives and budget.
                    </p>
                  </div>
                </div>
                <div className="icon-box">
                  <div className="icon">
                    <div className="icon-inner">
                      <TbTruckDelivery />
                    </div>
                  </div>
                  <div className="content">
                    <h3>Deliver</h3>
                    <p>
                      We guarantee timely delivery and quality assurance at
                      every stage of project execution.
                    </p>
                  </div>
                </div>
                <div className="icon-box">
                  <div className="icon">
                    <div className="icon-inner">
                      <MdSupportAgent />
                    </div>
                  </div>
                  <div className="content">
                    <h3>Support</h3>
                    <p>
                      Dedicated after-service and ongoing support for optimal
                      performance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* INDUSTRIES WE SERVE */}
        <section id="industries-we-serve">
          <div className="container mobile-space-remove">
            <div className="row top-head">
              <h2 className="main-head">Industries We Serve</h2>
              <p className="textdesc">
                As a global sourcing company, we proudly support a wide range of
                industries, delivering reliable technologies and sustainable
                solutions. Our clients trust us for precision, quality, and
                efficiency across every application.
              </p>
            </div>
            <div className="row">
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={ManufacturingFabrication}
                    alt="Manufacturing Fabrication"
                    title="Manufacturing Fabrication"
                  ></Image>
                  <h3>Manufacturing & Fabrication</h3>
                  <p>
                    Complete machinery, automation, and process control
                    solutions.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image src={OilGas} alt="Oil & Gas" title="Oil & Gas"></Image>
                  <h3>Oil & Gas</h3>
                  <p>
                    Reliable equipment sourcing and maintenance for critical
                    operations.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={PowerGeneration}
                    alt="Power Generation & Utilities"
                    title="Power Generation & Utilities"
                  ></Image>
                  <h3>Power Generation & Utilities</h3>
                  <p>
                    Electrical systems and automation components for consistent
                    energy delivery.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={RenewableEnergy}
                    alt="Renewable Energy"
                    title="Renewable Energy"
                  ></Image>
                  <h3>Renewable Energy</h3>
                  <p>
                    Smart systems supporting solar, wind, and hybrid energy
                    solutions.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={ChemicalPetrochemicalProcessing}
                    alt="Chemical & Petrochemical Processing"
                    title="Chemical & Petrochemical Processing"
                  ></Image>
                  <h3>Chemical & Petrochemical Processing</h3>
                  <p>
                    Process efficiency through advanced automation and
                    instrumentation.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={IndustrialAutomationRobotics}
                    alt="Industrial Automation & Robotics"
                    title="Industrial Automation & Robotics"
                  ></Image>
                  <h3>Industrial Automation & Robotics</h3>
                  <p>
                    Integrated industrial automation in Asia, Europe and the
                    Middle East with world-class control systems.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={SemiconductorChipManufacturing}
                    alt="Semiconductor & Chip Manufacturing"
                    title="Semiconductor & Chip Manufacturing"
                  ></Image>
                  <h3>Semiconductor & Chip Manufacturing</h3>
                  <p>
                    Precision components and automation for efficient
                    production.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={Telecommunications}
                    alt="Telecommunications"
                    title="Telecommunications"
                  ></Image>
                  <h3>Telecommunications</h3>
                  <p>Network infrastructure, power systems, and components</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={MedicalDevicesEquipment}
                    alt="Medical Devices Equipment"
                    title="Medical Devices Equipment"
                  ></Image>
                  <h3>Medical Devices & Equipment</h3>
                  <p>Electronic modules, precision tools, and servicing</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={AutomationControlSystems}
                    alt="Automation & Control Systems"
                    title="Automation & Control Systems"
                  ></Image>
                  <h3>Automation & Control Systems</h3>
                  <p>
                    Smart technologies for industrial efficiency and
                    reliability.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={DataCentersITInfrastructure}
                    alt="Data Centers & IT Infrastructure"
                    title="Data Centers & IT Infrastructure"
                  ></Image>
                  <h3>Data Centers & IT Infrastructure</h3>
                  <p>Power and cooling solutions for critical IT systems.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={ElectricVehicleSector}
                    alt="Electric Vehicle (EV) Sector"
                    title="Electric Vehicle (EV) Sector"
                  ></Image>
                  <h3>Electric Vehicle (EV) Sector</h3>
                  <p>
                    Advanced electronics and systems for sustainable mobility.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={MarinePortOperations}
                    alt="Marine & Port Operations"
                    title="Marine & Port Operations"
                  ></Image>
                  <h3>Marine & Port Operations</h3>
                  <p>
                    Reliable equipment for port automation and vessel
                    maintenance.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={SupplyChainLogisticsProviders}
                    alt="Supply Chain & Logistics Providers"
                    title="Supply Chain & Logistics Providers"
                  ></Image>
                  <h3>Supply Chain & Logistics Providers</h3>
                  <p>
                    Integrated systems for seamless operations and tracking.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="industries-box">
                  <Image
                    src={RailMetroSystems}
                    alt="Rail & Metro Systems"
                    title="Rail & Metro Systems"
                  ></Image>
                  <h3>Rail & Metro Systems</h3>
                  <p>
                    High-performance control and safety technologies for
                    transit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* TRUSTED PARTNERS & BRANDS  */}
        {/* <TrustedPartnersBrands /> */}
        {/* CTA */}
        <CTA />
      </div>
    </>
  );
};

export default page;
