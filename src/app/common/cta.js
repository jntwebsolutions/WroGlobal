import React from "react";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";
const cta = () => {
  return (
    <section id="cta">
      <div className="container mobile-space-remove">
        <div className="row top-head">
          <h2 className="main-head">Ready to Get Started?</h2>
          <p className="textdesc">
            Contact Us and discover how WRO Group can strengthen your operations
            with advanced industrial and supply chain management solutions.
          </p>
          <div className="double-btn">
            <Link href="/contact-us" className="common-btn get-a-quote">
              Request A Quote
              <span>
                <GoArrowRight />
              </span>
            </Link>
            <Link href="/services" className="common-btn explore-our-services">
              Explore Our Services
              <span>
                <GoArrowRight />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default cta;
