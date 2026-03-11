import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaGlobe } from "react-icons/fa";
import Logo from "../assests/Logo.svg";
const footer = () => {
  return (
    <div id="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 logo">
            <Link href="/">
              <Image src={Logo} alt="Logo" title="Logo"></Image>
            </Link>
            <p>
              World Resources & Operations Group (WRO) is your trusted partner
              for trading and distribution of industrial, electronic, and
              automobile equipment. With expertise spanning sourcing, supply
              chain management, consulting, and product innovation, we deliver
              tailored solutions that help businesses grow. Operating in Asia,
              Europe and the Middle East. WRO combines global reach with local
              expertise to create long-lasting value.
            </p>
          </div>
          <div className="col-lg-2 col-md-6 links quick-links">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link href="#">Home</Link>
              </li>
              <li>
                <Link href="/about-us">About Us</Link>
              </li>
              <li>
                <Link href="/core-trade-area">Core Trade Area</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/contact-us">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 links products">
            <h3>Services</h3>
            <ul>
              <li>
                <Link href="/services/sourcing-and-procurement">Sourcing & Procurement</Link>
              </li>
              <li>
                <Link href="/services/supply-chain-management">
                  Supply Chain Management
                </Link>
              </li>
              <li>
                <Link href="/services/maintenance-and-upgrades">
                  Maintenance & Upgrades
                </Link>
              </li>
              <li>
                <Link href="/services/consulting-services">
                  Consulting Services
                </Link>
              </li>
              <li>
                <Link href="/services/new-product-development">
                  New Product Development
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 links contact-us">
            <h3>Contact Us</h3>
            <ul>
              <li>
                <FaGlobe />
                <div className="addresss">
                  <div className="single-addresss">
                    <h4>Hong Kong Office </h4>
                    <a
                      href="https://maps.app.goo.gl/JYfLi8V7WnikB36x7"
                      target="_blank"
                    >
                      WRO GROUP LIMITED <br></br>
                      Unit 1603, 16/F The L Plaza<br></br>
                      367-375 Queen's Rd Central<br></br>
                      Hong Kong
                    </a>
                  </div>
                </div>
              </li>
              <li>
                <FaGlobe />
                <div className="addresss">
                  <div className="single-addresss">
                    <h4>India Office </h4>
                    <a
                      href="https://maps.app.goo.gl/ddsgrSni7TfFWbj26"
                      target="_blank"
                    >
                      WRO GROUP <br></br>
                      2nd Floor, SEBIZ Square<br></br>
                      Sector 67, Mohali <br></br>
                      India<br></br>
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="top-border">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-12 mobile-space-remove">
              <p> © Copyright WRO Group. All rights reserved.</p>
            </div>
            <div className="col-lg-6 col-md-12 mobile-space-remove">
              <ul>
                <li>
                  <Link href="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms-of-service">Terms of Service</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default footer;
