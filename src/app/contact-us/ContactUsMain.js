import React from "react";
import "./style.css";
import { LuPhoneCall } from "react-icons/lu";
import { GrMail } from "react-icons/gr";
import { LiaFaxSolid } from "react-icons/lia";
import { IoMdMail } from "react-icons/io";
import { FaMapMarkerAlt } from "react-icons/fa";
import CommonBanner from "../common/commonBanner";
import ContactForm from "../common/contactform";
import CTA from "../common/cta";
import ContactBanner from "../assests/contact-bg.webp";
export const pageId = "about-page";
const page = () => {
  return (
    <div id="contact-us">
      {/* COMMON BANNER */}
      <CommonBanner
        title="Contact Us"
        description="   Connect with Your Global Sourcing Company & Industrial Partner"
        image={ContactBanner}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact Us", active: true },
        ]}
      />
      {/* GET CONNECTED WITH WRO GROUP */}
      <section id="get-connected">
        <div className="container mobile-space-remove">
          <div className="row top-head">
            <h2 className="main-head">
              Let’s Build the Future of Industry — Together!
            </h2>
            <p className="textdesc">
              Ready to optimize your supply chain or discuss your next
              industrial automation project? Reach out to our expert team today.
            </p>
          </div>
        </div>
      </section>
      {/* CONTACT FORM */}
      <ContactForm />
      {/* MAP */}
      <div id="map">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h3>Hong Kong Office</h3>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.7842030097413!2d114.1491337!3d22.286162899999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8453f20f749fc419%3A0x3a13342fa0a068eb!2sWRO%20Group%20Limited!5e0!3m2!1sen!2sin!4v1769585320648!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>
            </div>
            <div className="col-md-6">
              <h3>India Office</h3>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3431.3532044163167!2d76.72630199999999!3d30.680336899999993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xad62a001293e2c31%3A0xb188bcf4aa0fe12!2sWRO%20Group!5e0!3m2!1sen!2sru!4v1769672009679!5m2!1sen!2sru"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
      {/* CTA */}
      <CTA />
    </div>
  );
};

export default page;
