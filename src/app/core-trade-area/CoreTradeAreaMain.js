"use client";

import "./style.css";
import Link from "next/link";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { IoTrendingUpSharp } from "react-icons/io5";
import { PiHexagon } from "react-icons/pi";
import { RxCheckbox } from "react-icons/rx";
import { BiSupport } from "react-icons/bi";
import CommonBanner from "../common/commonBanner";
import CTA from "../common/cta";
import Faq from "../common/faq";
import CoreTradeAreaMainBg from "../../../public/assests/trade-bg.webp";
import InnovationMeetsExpertise from "../assests/Where Innovation Meets Expertise in Trade Services.webp";
import IndustrialSystemsandSolutions from "../assests/Trade Solutions Across Industries Industrial Equipment.webp";
import ElectronicsandAutomation from "../assests/Trade Electronics and Automation.webp";
import TradeAutomotiveandMobility from "../assests/Trade Automotive and Mobility.webp";
import WhyWROGlobal from "../assests/Why-WRO-Global.webp";
const page = () => {
  return (
    <div id="trade-area">
      {/* COMMON BANNER */}
      <CommonBanner
        title="Core Trade Area"
        description="As a global sourcing company, we blend engineering expertise and innovation to deliver efficient, sustainable solutions."
        image={CoreTradeAreaMainBg}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Core Trade Area", active: true },
        ]}
      />
      {/* WHERE INNOVATION MEETS EXPERTISE IN TRADE SERVICES */}
      <section id="innovation-meets-expertise">
        <div className="container mobile-space-remove">
          <div className="row">
            <div className="col-lg-6 left">
              <h2 className="main-head">
                Where Innovation Meets Expertise in Trade Services
              </h2>
              <p className="textdesc">
                For more than four years, WRO Group has been a trusted global
                sourcing company, empowering businesses across manufacturing,
                production, and infrastructure sectors. Our expertise in supply
                chain management solutions ensures seamless coordination from
                sourcing to delivery, helping clients achieve greater efficiency
                and operational excellence.
              </p>
              <p className="textdesc">
                Driven by a commitment to innovation and quality, we work
                closely with leading manufacturers and distributors worldwide.
                This collaborative approach enables us to provide premium
                products, optimized logistics, and scalable solutions that
                enhance productivity, reduce costs, and build lasting value
                across diverse industrial markets.
              </p>
              <div className="row all-funfacts">
                <div className="col-md-4 col-4 funfact">
                  <h3>
                    98<span>%</span>
                  </h3>
                  <p>Proven Success Rate </p>
                </div>
                <div className="col-md-4 col-4 funfact">
                  <h3>
                    2,000<span>+</span>
                  </h3>
                  <p>Products Delivered Successfully</p>
                </div>
                <div className="col-md-4 col-4 funfact">
                  <h3>
                    4<span>+</span>
                  </h3>
                  <p>Years Industry Expertise</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 right">
              <Image
                src={InnovationMeetsExpertise}
                alt="InnovationMeetsExpertise"
                title="InnovationMeetsExpertise"
              ></Image>
            </div>
          </div>
        </div>
      </section>
      {/* TRADE SOLUTIONS ACROSS INDUSTRIES */}
      <section id="trade-solutions">
        <div className="container mobile-space-remove">
          <div className="row top-head">
            <h2 className="main-head">Trade Solutions for Every Industry</h2>
            <p className="textdesc">
              Our diverse service portfolio helps clients streamline operations,
              reduce costs, and gain a stronger competitive edge in dynamic
              markets.
            </p>
          </div>
          <div className="row industrial-systems industrial-systems-and-solutions">
            <div className="col-md-6">
              <Image
                src={IndustrialSystemsandSolutions}
                alt="Industrial Systems and Solutions"
                title="Industrial Systems and Solutions"
              ></Image>
            </div>
            <div className="col-md-6 right">
              <h2 className="main-head">Industrial Systems and Solutions</h2>
              <p className="textdesc">
                WRO Group provides comprehensive industrial equipment supply,
                installation, and industrial maintenance services for heavy
                machinery, construction systems, and manufacturing plants.
                Through our reliable global sourcing networks, we deliver
                cost-effective and durable solutions that meet international
                safety and quality standards.
              </p>
              <h4>Benefits</h4>
              <ul>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Increased productivity and efficiency
                </li>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Reduced downtime
                </li>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Improve workplace safety
                </li>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Sustainable operations.
                </li>
              </ul>
              <Link
                href="/core-trade-area/industrial-systems-and-solutions"
                className="common-btn"
              >
                Learn more
                <span>
                  <GoArrowRight />
                </span>
              </Link>
            </div>
          </div>
          <div className="row electronics-and-automation">
            <div className="col-md-6 right">
              <h2 className="main-head">Electronics and Automation</h2>
              <p className="textdesc">
                As a leading electronic components distributor, WRO Group
                supplies a full range of automation systems, sensors, control
                units, and integrated circuit solutions. We support clients in
                upgrading and automating their production facilities through
                advanced technologies and customized industrial automation in
                Asia/Europe/Middle East.
              </p>
              <h4>Benefits</h4>
              <ul>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Enhanced process efficiency
                </li>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Improved energy optimization
                </li>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Reliable automation performance
                </li>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Support modern industrial needs
                </li>
              </ul>
              <Link
                href="/core-trade-area/electronics-and-automation"
                className="common-btn"
              >
                Learn more
                <span>
                  <GoArrowRight />
                </span>
              </Link>
            </div>
            <div className="col-md-6">
              <Image
                src={ElectronicsandAutomation}
                alt="Electronics and Automation"
                title="Electronics and Automation"
              ></Image>
            </div>
          </div>
          <div className="row industrial-systems">
            <div className="col-md-6">
              <Image
                src={TradeAutomotiveandMobility}
                alt="Automotive and Mobility"
                title="Automotive and Mobility"
              ></Image>
            </div>
            <div className="col-md-6 right">
              <h2 className="main-head">Automotive and Mobility</h2>
              <p className="textdesc">
                From powertrain systems to smart vehicle electronics, WRO Group
                provides comprehensive automotive systems solutions that enhance
                safety, efficiency, and sustainability. Our team works closely
                with OEMs and tier suppliers to deliver innovative components
                and supply chain management solutions.
              </p>
              <h4>Benefits</h4>
              <ul>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Improved vehicle performance
                </li>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Operating cost reduction
                </li>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Better technology-driven innovation
                </li>
                <li>
                  <span>
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  Improved process efficiency
                </li>
              </ul>
              <Link
                href="/core-trade-area/automotive-and-mobility"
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
      </section>
      {/* NEXT PROJECT TOGETHER */}
      <section id="next-project-together" className="bgimg">
        <div className="container">
          <div className="row top-head">
            <h2 className="main-head">
              Let's Drive Industrial Progress Together
            </h2>
            <p className="textdesc">
              Partner with WRO Group to drive industrial growth through tailored
              strategies and forward-looking solutions.
            </p>
            <Link href="/contact-us" className="common-btn">
              Know more
              <span>
                <GoArrowRight />
              </span>
            </Link>
          </div>
        </div>
      </section>
      {/* WHY WRO GLOBAL */}
      <section id="why-wro-global">
        <div className="container mobile-space-remove">
          <div className="row top-head">
            <h2 className="main-head">Why WRO Global</h2>
            <p className="textdesc">
              With deep market insights, global partnerships, and a strong focus
              on quality, WRO Group delivers unmatched reliability across every
              trade engagement. Our expertise ensures consistency, compliance,
              and customer satisfaction at every stage.
            </p>
          </div>
          <div className="row">
            <div className="col-md-6">
              <Image
                src={WhyWROGlobal}
                alt="Why WRO Global"
                title="Why WRO Global"
              ></Image>
              <div className="client-satisfaction">
                <h2>98%</h2>
                <p>Client Satisfaction</p>
              </div>
            </div>
            <div className="col-md-6 right">
              <div className="icon-box">
                <div className="icon">
                  <div className="icon-inner">
                    <IoTrendingUpSharp />
                  </div>
                </div>
                <div className="content">
                  <h4>Consultation & Analysis</h4>
                  <p className="textdesc">
                    We help you identify trade opportunities and optimize
                    sourcing strategies for maximum efficiency.
                  </p>
                </div>
              </div>
              <div className="icon-box">
                <div className="icon">
                  <div className="icon-inner">
                    <PiHexagon />
                  </div>
                </div>
                <div className="content">
                  <h4>System Design</h4>
                  <p className="textdesc">
                    With product development consulting, we help develop
                    tailored industrial systems that enhance performance and
                    reliability.
                  </p>
                </div>
              </div>
              <div className="icon-box">
                <div className="icon">
                  <div className="icon-inner">
                    <RxCheckbox />
                  </div>
                </div>
                <div className="content">
                  <h4>Quality Control</h4>
                  <p className="textdesc">
                    We ensure compliance through rigorous inspection, testing,
                    and international certification standards.
                  </p>
                </div>
              </div>
              <div className="icon-box">
                <div className="icon">
                  <div className="icon-inner">
                    <BiSupport />
                  </div>
                </div>
                <div className="content">
                  <h4>Delivery & Support</h4>
                  <p className="textdesc">
                    We offer on-time logistics, installation, and after-sales
                    support to ensure continuous operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* FREQUENTLY ASKED QUESTIONS */}
      <Faq />
      {/* CTA */}
      <CTA />
    </div>
  );
};

export default page;
