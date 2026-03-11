import React from "react";
import "./home.css";
import Image from "next/image";
import Link from "next/link";
import GlobalEquipmentSolutions from "./common/globalEquipmentSolutions";
import TrustedPartnersBrands from "./common/trustedpartnersbrands";
import ContactForm from "./common/contactform";
import CTA from "./common/cta";
import { GoArrowRight } from "react-icons/go";
import { FaHeadphonesAlt } from "react-icons/fa";
import { AiFillTool } from "react-icons/ai";
import { FiMapPin } from "react-icons/fi";
import { GiChaingun } from "react-icons/gi";
import { GrVmMaintenance } from "react-icons/gr";
import { RiContactsLine } from "react-icons/ri";
import { PiHandCoinsBold } from "react-icons/pi";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { AiOutlineStock } from "react-icons/ai";
import { TbHexagonMinus } from "react-icons/tb";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import address from "./assests/address.webp";
import IndustrialSystemsandSolutions from "./assests/Industrial Systems and Solutions.webp";
import ElectronicsandAutomation from "./assests/Electronics and Automation.webp";
import AutomotiveandMobility from "./assests/Automotive and Mobility.webp";
import ManufacturingFabrication from "./assests/Manufacturing & Fabrication.webp";
import OilGas from "./assests/Oil & Gas.webp";
import PowerGeneration from "./assests/Power Generation & Utilities.webp";
import RenewableEnergy from "./assests/Renewable Energy.webp";
import ChemicalPetrochemicalProcessing from "./assests/Chemical & Petrochemical Processing.webp";
import IndustrialAutomationRobotics from "./assests/Industrial Automation & Robotics.webp";
import KickStartGlobal from "./assests/Kick Start Global.webp";

const page = () => {
  return (
    <>
      {/* HOME */}
      <div id="home">
        {/* BANNER */}
        <section id="banner" className="bgimg">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 mobile-space-remove">
                <h1>
                  Powering Global Industries with Reliable Equipment and Smart
                  Solutions
                </h1>
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-6">
                    <div className="fun-fact-box">
                      <h3>Products Delivered Successfully</h3>
                      <h2>
                        2000<sup>+</sup>
                      </h2>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-3 col-6">
                    {" "}
                    <div className="fun-fact-box">
                      <h3>Client Satisfaction Rate</h3>
                      <h2>
                        98<sup>%</sup>
                      </h2>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-3 col-6">
                    {" "}
                    <div className="fun-fact-box">
                      <h3>
                        Countries<br></br> Served
                      </h3>
                      <h2>
                        15<sup>+</sup>
                      </h2>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-3 col-6">
                    {" "}
                    <div className="fun-fact-box">
                      <h3>
                        Global<br></br> Clients
                      </h3>
                      <h2>
                        100<sup>+</sup>
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 mobile-space-remove right">
                <p className="textdesc">
                  At WRO Group, we connect innovation with execution to help
                  industries operate smarter and scale faster. With 4+ years of
                  proven expertise, we have become a trusted global sourcing
                  company serving clients across Asia, Europe and the Middle
                  East.
                </p>
                <div className="double-btn">
                  <Link href="/contact-us" className="common-btn get-a-quote">
                    Request A Quote
                    <span>
                      <GoArrowRight />
                    </span>
                  </Link>
                  <Link
                    href="/services"
                    className="common-btn explore-our-services"
                  >
                    Explore Our Services
                    <span>
                      <GoArrowRight />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ADDRESS */}
        {/* <section id="address">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-3 col-md-12"></div>
              <div className="col-lg-9 col-md-12">
                <div className="row right">
                  <div className="col-lg-4 col-md-6 box">
                    <div className="address-box left">
                      <div className="address-icon">
                        <FaHeadphonesAlt />
                        Contact us
                      </div>
                      <ul>
                        <li>
                          <span>Email:</span>
                          <a href="mailto:info@wrogroup.com">
                            info@wrogroup.com
                          </a>
                        </li>
                        <li>
                          <span>Phone:</span>
                          <a href="#">+971 4 XXX XXXX</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 box">
                    {" "}
                    <div className="address-box">
                      <div className="address-icon">
                        <FiMapPin />
                        Our location
                      </div>
                      <ul>
                        <li>
                          <span>Dubai</span>
                          <a
                            href="https://www.google.com/maps?q=Business+Bay,+Dubai,+United+Arab+Emirates"
                            target="_blank"
                          >
                            Business Bay Dubai, United Arab Emirates
                          </a>
                        </li>
                        <li>
                          <span>India</span>
                          <a
                            href="https://www.google.com/maps?q=Andheri+East,+Mumbai,+Maharashtra,+India"
                            target="_blank"
                          >
                            Andheri East Mumbai, Maharashtra, India
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-12 p-0">
                    <Image src={address} alt="address" title="address" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}
        {/* WHAT WE OFFER */}
        <section id="what-we-offer">
          <div className="container mobile-space-remove">
            <div className="row top-head">
              <h2 className="main-head">What We Offer</h2>
              <p className="textdesc">
                Whether you are sourcing specialized components or require
                product development consulting, we are your one-stop partner for
                all your needs.
              </p>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-6">
                <Link href="/services/sourcing-and-procurement">
                  <div className="offer-box">
                    <div className="icon">
                      <AiFillTool />
                    </div>
                    <div className="content">
                      <h4>Sourcing & Procurement</h4>
                      <p className="textdesc">
                        As a global sourcing company, we offer global
                        procurement of premium industrial equipment and
                        components.
                      </p>
                      {/* <Link href="/services/sourcing">
                        Learn More
                        <span>
                          {" "}
                          <GoArrowRight />
                        </span>
                      </Link> */}
                      <div className="button">
                        {" "}
                        Learn More
                        <span>
                          {" "}
                          <GoArrowRight />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-lg-4 col-md-6">
                <Link href="/services/supply-chain-management">
                  <div className="offer-box">
                    <div className="icon">
                      <GiChaingun />
                    </div>
                    <div className="content">
                      <h4>Supply Chain Management</h4>
                      <p className="textdesc">
                        With advanced supply chain management solutions, we
                        streamline procurement, logistics, and vendor management
                        processes.
                      </p>
                      <div className="button">
                        Learn More
                        <span>
                          {" "}
                          <GoArrowRight />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-lg-4 col-md-6">
                <Link href="/services/maintenance-and-upgrades">
                  <div className="offer-box">
                    <div className="icon">
                      <GrVmMaintenance />
                    </div>
                    <div className="content">
                      <h4>Maintenance & Upgrades</h4>
                      <p className="textdesc">
                        Our industrial maintenance services provide expert
                        technical support and system optimization to maximize
                        reliability and extend operational life.
                      </p>
                      <div className="button">
                        Learn More
                        <span>
                          {" "}
                          <GoArrowRight />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-lg-4 col-md-6">
                <Link href="/services/consulting-services">
                  <div className="offer-box">
                    <div className="icon">
                      <RiContactsLine />
                    </div>
                    <div className="content">
                      <h4>Consulting Services</h4>
                      <p className="textdesc">
                        With product development consulting, we deliver expert
                        insights and innovative solutions that achieve
                        measurable results.
                      </p>
                      <div className="button">
                        Learn More
                        <span>
                          {" "}
                          <GoArrowRight />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-lg-4 col-md-6">
                <Link href="/services/new-product-development">
                  <div className="offer-box">
                    <div className="icon">
                      <PiHandCoinsBold />
                    </div>
                    <div className="content">
                      <h4>New Product Development</h4>
                      <p className="textdesc">
                        From development consulting and industrial automation to
                        industrial solutions supply, we are your best partner
                        when developing new products.
                      </p>
                      <div className="button">
                        Learn More
                        <span>
                          {" "}
                          <GoArrowRight />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-lg-4 col-md-6 last-box">
                <div className="offer-box bgimg">
                  <h4>Ready to Elevate Your Business?</h4>
                  <p className="textdesc">
                    Partner with WRO Global for reliable sourcing, efficient
                    supply chain management, expert consulting, and innovative
                    product solutions tailored to your needs.
                  </p>
                  <Link href="/services" className="common-btn get-a-quote">
                    Get Started Today
                    <span>
                      <GoArrowRight />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* OUR TRADE AREAS */}
        <section id="our-trade-areas">
          <div className="container mobile-space-remove">
            <div className="row top-head">
              <h2 className="main-head">Core Trade Areas</h2>
              <p className="textdesc">
                We specialize in three major domains; industrial systems,
                electronics, and automotive technologies
              </p>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-6">
                <Link href="/core-trade-area/industrial-systems-and-solutions">
                  <div className="offer-box">
                    <div className="image">
                      <Image
                        src={IndustrialSystemsandSolutions}
                        alt="Industrial Systems and Solutions"
                        title="Industrial Systems and Solutions"
                      ></Image>
                    </div>
                    <div className="content">
                      <h4>Industrial Systems and Solutions</h4>
                      <p className="textdesc">
                        From automation machinery to energy systems, we provide
                        durable, efficient equipment for modern industries.
                      </p>
                      <div className="button">
                        Learn More
                        <span>
                          {" "}
                          <GoArrowRight />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-lg-4 col-md-6">
                <Link href="/core-trade-area/electronics-and-automation">
                  <div className="offer-box">
                    <div className="image">
                      <Image
                        src={ElectronicsandAutomation}
                        alt="Electronics and Automation"
                        title="Electronics and Automation"
                      ></Image>
                    </div>
                    <div className="content">
                      <h4>Electronics and Automation</h4>
                      <p className="textdesc">
                        As a leading electronic components distributor, we
                        provide advanced automation and control technologies.
                      </p>
                      <div className="button">
                        Learn More
                        <span>
                          {" "}
                          <GoArrowRight />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-lg-4 col-md-6">
                <Link href="/core-trade-area/automotive-and-mobility">
                  <div className="offer-box">
                    <div className="image">
                      <Image
                        src={AutomotiveandMobility}
                        alt="Automotive and Mobility"
                        title="Automotive and Mobility"
                      ></Image>
                    </div>
                    <div className="content">
                      <h4>Automotive and Mobility</h4>
                      <p className="textdesc">
                        Cutting-edge automotive systems solutions for OEMs,
                        distributors, and aftermarket operations.
                      </p>
                      <div className="button">
                        Learn More
                        <span>
                          {" "}
                          <GoArrowRight />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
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
                Our global network enables us to serve a diverse range of
                industries with precision and reliability. WRO Group is proud to
                support sectors driving the future of industrial innovation and
                infrastructure.
              </p>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-6">
                <div className="industries-box">
                  <Image
                    src={ManufacturingFabrication}
                    alt="Manufacturing Fabrication"
                    title="Manufacturing Fabrication"
                  ></Image>
                  <h3>Manufacturing & Fabrication</h3>
                  <p>
                    Streamlining processes through smart technology integration.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="industries-box">
                  <Image src={OilGas} alt="Oil & Gas" title="Oil & Gas"></Image>
                  <h3>Oil & Gas</h3>
                  <p>
                    Delivering specialized systems and supply chain expertise.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="industries-box">
                  <Image
                    src={PowerGeneration}
                    alt="Power Generation & Utilities"
                    title="Power Generation & Utilities"
                  ></Image>
                  <h3>Power Generation & Utilities</h3>
                  <p>
                    Providing high-efficiency equipment for energy and utilities
                    operations.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="industries-box">
                  <Image
                    src={RenewableEnergy}
                    alt="Renewable Energy"
                    title="Renewable Energy"
                  ></Image>
                  <h3>Renewable Energy</h3>
                  <p>
                    Supporting the transition to sustainable and eco-friendly
                    solutions.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="industries-box">
                  <Image
                    src={ChemicalPetrochemicalProcessing}
                    alt="Chemical & Petrochemical Processing"
                    title="Chemical & Petrochemical Processing"
                  ></Image>
                  <h3>Chemical & Petrochemical Processing</h3>
                  <p>
                    Providing Industrial Systems and Solutions and supply chain
                    management solutions.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="industries-box">
                  <Image
                    src={IndustrialAutomationRobotics}
                    alt="Industrial Automation & Robotics"
                    title="Industrial Automation & Robotics"
                  ></Image>
                  <h3>Industrial Automation & Robotics</h3>
                  <p>
                    Reliable distribution of advanced electronic components.
                  </p>
                </div>
              </div>
            </div>
            <div className="row">
              <Link
                href="/services#industries-we-serve"
                className="common-btn get-a-quote"
              >
                Explore All Industries
                <span>
                  <GoArrowRight />
                </span>
              </Link>
            </div>
          </div>
        </section>
        {/* GLOBAL EQUIPMENT SOLUTIONS */}
        <GlobalEquipmentSolutions />
        {/* NEXT PROJECT TOGETHER */}
        <div id="home-project-together" className="bgimg">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12"></div>
              <div className="col-lg-6 col-md-12 right">
                <h2 className="main-head">
                  Partner With Us to Power Your Next Project
                </h2>
                <p className="textdesc">
                  We guarantee reliable sourcing, seamless supply chain,
                  innovative solutions and expert consulting.
                </p>
                <Link href="/contact-us" className="common-btn get-a-quote">
                  Contact Now
                  <span>
                    <GoArrowRight />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* WHY KICK START GLOBAL */}
        <section id="kick-start-global">
          <div className="container mobile-space-remove">
            <div className="row top-head">
              <h2 className="main-head">Why WRO Global</h2>
              <p className="textdesc">
                We go beyond distribution; we partner in your success. With deep
                technical expertise, a global logistics network, and a strong
                commitment to quality, WRO Global delivers unmatched reliability
                and value.
              </p>
            </div>
            <div className="row column-reverse">
              <div className="col-lg-7 col-md-12 left">
                <Image
                  src={KickStartGlobal}
                  alt="Kick Start Global"
                  title="Kick Start Global"
                ></Image>
                <div className="client-satisfy">
                  <h3>98%</h3>
                  <p>Client Satisfaction</p>
                </div>
              </div>
              <div className="col-lg-5 col-md-12 right">
                <div className="global-box">
                  <div className="icon">
                    <div className="icon-inner">
                      <AiOutlineStock />
                    </div>
                  </div>
                  <div className="content">
                    <h3>Proven Track Record</h3>
                    <p>
                      Over 4 years of operational excellence and client success.
                    </p>
                  </div>
                </div>
                <div className="global-box">
                  <div className="icon">
                    <div className="icon-inner">
                      <TbHexagonMinus />
                    </div>
                  </div>
                  <div className="content">
                    <h3>System Design Expertise</h3>
                    <p>
                      Engineering-led support for product selection and
                      customization.
                    </p>
                  </div>
                </div>
                <div className="global-box">
                  <div className="icon">
                    <div className="icon-inner">
                      <IoShieldCheckmarkOutline />
                    </div>
                  </div>
                  <div className="content">
                    <h3>Reliability & Consistency</h3>
                    <p>Certified quality standards across all solutions.</p>
                  </div>
                </div>
                <div className="global-box">
                  <div className="icon">
                    <div className="icon-inner">
                      <TfiHeadphoneAlt />
                    </div>
                  </div>
                  <div className="content">
                    <h3>Delivery & Support</h3>
                    <p>
                      Fast, flexible, and transparent service at every step.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* TRUSTED PARTNERS & BRANDS */}
        {/* <TrustedPartnersBrands /> */}
        {/* CONTACT FORM */}
        <ContactForm />
        {/* CTA */}
        <CTA />
      </div>
    </>
  );
};

export default page;
