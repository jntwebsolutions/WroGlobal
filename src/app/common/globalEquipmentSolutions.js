import React from "react";
import Link from "next/link";
import Image from "next/image";
import "./style.css";
import { FaGlobe } from "react-icons/fa";
import { RiTeamFill } from "react-icons/ri";
import { IoMedalOutline } from "react-icons/io5";
import { TbTruckDelivery } from "react-icons/tb";
import { GoArrowRight } from "react-icons/go";
import globalEquipmentSolutions from "../assests/Driving Growth Through Global Equipment Solutions.webp";
const GlobalEquipmentSolutions = () => {
  return (
    <section id="global-equipment-solutions">
      <div className="container">
        <div className="row column-reverse">
          <div className="col-lg-6 col-md-12 mobile-space-remove">
            <p className="textdesc">
              At WRO Group, growth means progress and progress begins with
              reliable equipment and efficient operations. Our clients rely on
              us for equipment supply and industrial maintenance services.
            </p>
            <p className="textdesc">
              Through strategic sourcing and a dedicated global team, we ensure
              seamless access to critical components and industrial systems;
              anywhere, anytime. Our solutions reduce downtime and boost
              productivity.
            </p>
            <div className="row">
              <div className="col-md-6">
                <div className="globe-box">
                  <FaGlobe />
                  <h3>Global Reach</h3>
                  <p className="textdesc">
                    Our established network with trusted partners and brands
                    enable us to empower global business efficiency.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="globe-box">
                  <RiTeamFill />
                  <h3>Experienced Team</h3>
                  <p className="textdesc">
                    We bring over 4 years of proven expertise in supply chain,
                    maintenance, and product development consulting solutions.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="globe-box">
                  <IoMedalOutline />
                  <h3>Guaranteed Quality</h3>
                  <p className="textdesc">
                    Quality assurance drives everything we do; combining global
                    reach and local expertise for industrial excellence.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="globe-box Fast-Delivery">
                  <TbTruckDelivery />
                  <h3>Speedy Delivery</h3>
                  <p className="textdesc">
                    As a global sourcing company, we deliver faster and more
                    affordably than our competitors
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12 right">
            <h2 className="main-head">
              Driving Growth Through Global Equipment Solutions
            </h2>
            <Link href="/contact-us" className="common-btn get-a-quote">
              Get a quote
              <span>
                <GoArrowRight />
              </span>
            </Link>
            <Image
              src={globalEquipmentSolutions}
              alt="Global Equipment Solutions"
              title="Global Equipment Solutions"
            ></Image>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalEquipmentSolutions;
