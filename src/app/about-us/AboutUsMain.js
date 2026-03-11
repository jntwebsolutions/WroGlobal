import React from "react";
import Image from "next/image";
import Link from "next/link";
import CommonBanner from "../common/commonBanner";
import "./style.css";
import { PiCubeFocusLight } from "react-icons/pi";
import { AiOutlineStock } from "react-icons/ai";
import { LiaShareSquareSolid } from "react-icons/lia";
import { TbFlag3 } from "react-icons/tb";
import { GoArrowRight } from "react-icons/go";
import GlobalEquipmentSolutions from "../common/globalEquipmentSolutions";
import CTA from "../common/cta";
import AboutBanner from "../assests/about-bg.webp";
import TrustedPartnersBrands from "../common/trustedpartnersbrands";
import misionvisionimg from "../assests/mision-vision-img.webp";
import WorkWithUs from "../assests/Top Reasons to Work with Us.webp";
import InnovationTechnologyExcellence from "../assests/Innovation & Technology Excellence.webp";
import World from "../assests/world.webp";
const page = () => {
  return (
    <div id="about">
      {/* COMMON BANNER */}
      <CommonBanner
        title="About Us"
        description="We are a global sourcing company providing high-quality supply chain solutions across Asia, Europe, and the Middle East."
        image={AboutBanner}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About Us", active: true },
        ]}
      />
      {/* GLOBAL EQUIPMENT SOLUTIONS */}
      <GlobalEquipmentSolutions />
      {/* OUR COMMITMENT TO YOU */}
      <section id="our-commitment">
        <div className="container mobile-space-remove">
          <div className="row top-head">
            <h2 className="main-head">Our Promise to You</h2>
            <p className="textdesc">
              As a leading Industrial Systems and Solutions provider, we are
              committed to building long-term value through reliability,
              innovation, and customer satisfaction.
            </p>
          </div>
          <div className="row">
            <div className="col-md-6 left">
              <div className="commitment-box yellow">
                <h4>Quality First</h4>
                <p className="textdesc">
                  Quality First means our solutions meet global benchmarks. As a
                  certified electronic components distributor, we guarantee that
                  every piece of industrial equipment and solution we deliver
                  meets international standards of performance and safety,
                  ensuring reliability for your critical operations.
                </p>
              </div>
            </div>
            <div className="col-md-6 right">
              <div className="commitment-box black">
                <h4>Innovative Solutions</h4>
                <p className="textdesc">
                  We bring creativity and technical excellence to every
                  industrial and technological challenge. This approach drives
                  efficient industrial automation in Asia / Europe / Middle
                  East, delivering next-generation solutions that enhance your
                  competitive edge and long-term growth potential.
                </p>
              </div>
            </div>
            <div className="col-md-6 left">
              <div className="commitment-box black">
                <h4>Reliable Partnerships</h4>
                <p className="textdesc">
                  Partnerships are the cornerstone of WRO Group's operations.
                  Our long-term collaborations with premier manufacturers and
                  trusted distributors enable us to function as an efficient
                  global sourcing company, ensuring rock-solid supply
                  continuity, unmatched quality, and absolute trust in every
                  transaction.
                </p>
              </div>
            </div>
            <div className="col-md-6 right">
              <div className="commitment-box yellow">
                <h4>Customer-Centric Approach</h4>
                <p className="textdesc">
                  Every solution is tailored to align with your operational
                  goals and growth strategies. We specialize in providing the
                  precise supply chain management solutions and technical
                  expertise necessary to meet your unique needs and exceed your
                  performance expectations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* MISSION VISION */}
      <section id="mision-vision">
        <div className="container border-bottom">
          <div className="row">
            <div className="col-lg-3 col-md-6 col-6">
              <div className="funfact-box">
                <h2>
                  2000<span>+</span>
                </h2>
                <p>Products Delivered Successfully</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-6">
              <div className="funfact-box">
                <h2>
                  98<span>%</span>
                </h2>
                <p>Client Satisfaction Rate</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-6">
              <div className="funfact-box">
                <h2>
                  15<span>+</span>
                </h2>
                <p>Countries Served</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-6">
              <div className="funfact-box">
                <h2>
                  100<span>+</span>
                </h2>
                <p>Global Clients</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mission-vision-inner">
          <div className="container-fluid mission-vision-img">
            <div className="row">
              <div className="col-md-5 p-0">
                <Image
                  src={misionvisionimg}
                  alt="mision-vision-img"
                  title="mision-vision-img"
                ></Image>
              </div>
              <div className="col-md-7"></div>
            </div>
          </div>
          <div className="container mission-vision-content">
            <div className="row">
              <div className="col-lg-5 col-md-12"></div>
              <div className="col-lg-7 col-md-12 right">
                <div className="container">
                  <div className="row">
                    <div className="mission-vision-box">
                      <h2>Our Mission</h2>
                      <p>
                        As a global trading and distribution partner, WRO Group
                        is committed to empowering industries worldwide through
                        reliable sourcing, advanced supply chain solutions, and
                        innovative systems across industrial, electronic, and
                        automotive sectors. We strive to deliver sustainable,
                        technology-driven solutions that enhance operational
                        efficiency, support new product development, and drive
                        long-term growth and profitability for our clients.
                      </p>
                    </div>
                    <div className="mission-vision-box">
                      <h2>Our Vision</h2>
                      <p>
                        Our vision is to be the most trusted industrial
                        solutions provider in the world; delivering innovation,
                        reliability, and measurable value to clients across
                        Asia, Europe, and the Middle East .
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* WORK WITH US */}
      {/* <section id="work-with-us">
        <div className="container mobile-space-remove">
          <div className="row top-head">
            <h2 className="main-head">Our Commitment to You</h2>
            <p className="textdesc">
              Reliable solutions built for your specific needs, delivering
              quality, innovation, and lasting growth.
            </p>
          </div>
          <div className="row">
            <div className="col-md-4 left">
              <div className="work-box">
                <div className="icon-outer">
                  <div className="icon">
                    <PiCubeFocusLight />
                  </div>
                </div>
                <div className="content">
                  <h4>Customer Focus</h4>
                  <p>
                    Placing the needs and satisfaction of our clients at the
                    heart of everything we do, ensuring tailored solutions and
                    exceptional service.
                  </p>
                </div>
              </div>
              <div className="work-box">
                <div className="icon-outer">
                  <div className="icon">
                    <AiOutlineStock />
                  </div>
                </div>
                <div className="content">
                  <h4>Marketing Strength</h4>
                  <p>
                    Leveraging strategic insights, innovation, and industry
                    expertise to deliver strong market presence and competitive
                    advantage.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 middle">
              <Image
                src={WorkWithUs}
                alt="Top Reasons to Work with Us"
                title="Top Reasons to Work with Us"
              ></Image>
            </div>
            <div className="col-md-4 right">
              <div className="work-box">
                <div className="icon-outer">
                  <div className="icon">
                    <LiaShareSquareSolid />
                  </div>
                </div>
                <div className="content">
                  <h4>Value Proposition</h4>
                  <p>
                    Offering unique benefits and solutions that clearly
                    demonstrate why clients should choose us over competitors.
                  </p>
                </div>
              </div>
              <div className="work-box">
                <div className="icon-outer">
                  <div className="icon">
                    <TbFlag3 />
                  </div>
                </div>
                <div className="content">
                  <h4>Clarity</h4>
                  <p>
                    Communicating our mission, services, and goals transparently
                    so clients understand exactly what we deliver and why it
                    matters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
      {/* INNOVATION & TECHNOLOGY EXCELLENCE */}
      <section id="innovation-technology-excellence">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-md-12">
              <Image
                src={InnovationTechnologyExcellence}
                alt="Innovation & Technology Excellence"
                title="Innovation & Technology Excellence"
              ></Image>
            </div>
            <div className="col-lg-7 col-md-12 right">
              <h2 className="main-head">
                Driving Industrial Growth Through Smart Technology
              </h2>
              <p className="textdesc">
                As a premier global sourcing company, WRO Group doesn't just
                manage supply chains; we actively drive technological adoption.
                We are constantly scanning the markets across Asia, Europe, and
                the Middle East for disruptive, high-performance industrial
                systems and electronics. Our focus is on bringing you verified,
                cutting-edge solutions that translate directly into measurable
                operational advantages.
              </p>
              <p className="textdesc">
                This commitment to innovation ensures your enterprise remains
                competitive. We leverage our extensive network to offer
                strategic product development consulting, integrating the latest
                advancements into your current and future projects. Partner with
                us to future-proof your industrial operations with unmatched
                technical reliability and foresight.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* BEHIND THE MISSION */}
      {/* <section id="behind-the-mission">
        <div className="container">
          <div className="row">
            <div className="col-md-4 left">
              <h2 className="main-head">Meet the Minds Behind the Mission</h2>
              <p>
                Behind every solution is a team of dedicated professionals
                delivering expertise, innovation, and reliable service.
              </p>
              <Link href="/contact-us" className="common-btn">
                Book A Consultation
                <span>
                  <GoArrowRight />
                </span>
              </Link>
            </div>
            <div className="col-md-8">
              <div className="container">
                <div className="row">
                  <div className="col-md-4">
                    <div className="image-box">
                      <Image
                        src={AlexanderHayes}
                        alt="Alexander Hayes"
                        title="Alexander Hayes"
                      ></Image>
                      <div className="content">
                        <h1>Alexander Hayes</h1>
                        <p>Chief Executive Officer</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="image-box">
                      <Image
                        src={IsabellaMartinez}
                        alt="Isabella Martinez"
                        title="Isabella Martinez"
                      ></Image>
                      <div className="content">
                        <h1>Isabella Martinez</h1>
                        <p>Head of Operations</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="image-box">
                      <Image
                        src={MichaelBennett}
                        alt="Michael Bennett"
                        title="Michael Bennett"
                      ></Image>
                      <div className="content">
                        <h1>Michael Bennett</h1>
                        <p>Head of Product Development</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="image-box">
                      <Image
                        src={SophiaRossi}
                        alt="Sophia Rossi"
                        title="Sophia Rossi"
                      ></Image>
                      <div className="content">
                        <h1>Sophia Rossi</h1>
                        <p>Head of Sales & Marketing</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="image-box">
                      <Image
                        src={DanielCarter}
                        alt="Daniel Carter"
                        title="Daniel Carter"
                      ></Image>
                      <div className="content">
                        <h1>Daniel Carter</h1>
                        <p>Head of Customer Success</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="image-box">
                      <Image
                        src={OliviaThompson}
                        alt="Olivia Thompson"
                        title="Olivia Thompson"
                      ></Image>
                      <div className="content">
                        <h1>Olivia Thompson</h1>
                        <p>Head of Quality & Compliance</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>  */}
      {/* GLOBAL REACH, LOCAL EXPERTISE */}
      <section id="global-reach">
        <div className="container">
          <div className="row top-head">
            <h2 className="main-head">Global Reach, Local Expertise</h2>
            <p className="textdesc">
              WRO Group combines international experience with local insights to
              deliver superior outcomes wherever our clients are located.
            </p>
            <Link href="/contact-us" className="common-btn get-a-quote">
              Consult With Our Team
              <span>
                <GoArrowRight />
              </span>
            </Link>
            {/* <div className="btns">
              <button className="common-btn">Dubai</button>
              <button className="common-btn">India</button>
              <button className="common-btn">Hong Kong</button>
            </div> */}
          </div>
          {/* <div className="row">
            <Image
              src={World}
              alt="Global Reach, Local Expertise"
              title="Global Reach, Local Expertise"
            ></Image>
          </div> */}
        </div>
      </section>
      {/* TRUSTED PARTNERS & BRANDS */}
      {/* <TrustedPartnersBrands /> */}
      {/* CTA */}
      <CTA />
    </div>
  );
};

export default page;
