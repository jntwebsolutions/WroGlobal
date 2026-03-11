import React from "react";
import Link from "next/link";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import Institute from "../assests/institute.webp";
import enterprise from "../assests/enterprise.webp";
import agency from "../assests/agency.webp";
import startup from "../assests/startup.webp";
import company from "../assests/company.webp";
import venture from "../assests/venture.webp";
const trustedpartnersbrands = () => {
  return (
    <section id="trusted-partners-brands">
      <div className="container mobile-space-remove">
        <div className="row">
          <div className="col-lg-6 col-md-12 left">
            <h2 className="main-head">Trusted Partners & Brands</h2>
            <p className="textdesc">
              We collaborate with global manufacturers, distributors, and
              technology firms to deliver reliable, future-ready industrial
              solutions. Our partnerships ensure consistent quality,
              performance, and innovation.
            </p>
            <Link href="/contact-us" className="common-btn get-a-quote">
              Get a quote
              <span>
                <GoArrowRight />
              </span>
            </Link>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="row">
              <div className="col-md-6 col-6">
                <div className="partners-box">
                  <Image
                    src={Institute}
                    alt="Institute"
                    title="Institute"
                  ></Image>
                </div>
              </div>
              <div className="col-md-6 col-6">
                {" "}
                <div className="partners-box">
                  <Image
                    src={enterprise}
                    alt="enterprise"
                    title="enterprise"
                  ></Image>
                </div>
              </div>
              <div className="col-md-6 col-6">
                {" "}
                <div className="partners-box">
                  <Image src={agency} alt="agency" title="agency"></Image>
                </div>
              </div>
              <div className="col-md-6 col-6">
                {" "}
                <div className="partners-box">
                  <Image src={startup} alt="startup" title="startup"></Image>
                </div>
              </div>
              <div className="col-md-6 col-6">
                {" "}
                <div className="partners-box">
                  <Image src={company} alt="company" title="company"></Image>
                </div>
              </div>
              <div className="col-md-6 col-6">
                {" "}
                <div className="partners-box">
                  <Image src={venture} alt="venture" title="venture"></Image>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default trustedpartnersbrands;
