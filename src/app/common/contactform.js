"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import Image from "next/image";
import Link from "next/link";
import { IoCall } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";
import { FaMapMarkerAlt } from "react-icons/fa";
import { GoArrowRight } from "react-icons/go";
import { FaPhone } from "react-icons/fa6";
import HongKongOffice from "../assests/Hong Kong Office.webp";
const ContactForm = () => {
  const form = useRef();
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");
  const [captchaValue, setCaptchaValue] = useState(null);

  const validateForm = (formData) => {
    let newErrors = {};

    if (!formData.user_name.trim()) {
      newErrors.user_name = "Full name is required.";
    }

    if (!formData.user_tel.trim()) {
      newErrors.user_tel = "Phone number is required.";
    }

    if (!formData.user_email.trim()) {
      newErrors.user_email = "Email is required.";
    }

    if (!formData.services) {
      newErrors.services = "Please select a service.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    }

    return newErrors;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMsg("");

    const formData = {
      user_name: e.target.user_name.value,
      user_tel: e.target.user_tel.value,
      user_email: e.target.user_email.value,
      services: e.target.services.value,
      message: e.target.message.value,
    };

    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // 🔒 CHECK CAPTCHA
    if (!captchaValue) {
      setErrors({ captcha: "Please verify that you're not a robot." });
      return;
    }
    // old
    //{ wrogroupofficial@gmail.com
    // HP30A2272}
    // new
    // {wrogrouphk@gmail.com
    // zGp#@#7P6JtdWpr
    // }
    emailjs
      .sendForm(
        "service_420125i",
        "template_uon5f3a",
        form.current,
        "RwGAqCiPqRHuduygT",
      )
      .then(
        () => {
          setSuccessMsg("Your message has been sent successfully!");
          e.target.reset();
          setCaptchaValue(null);
        },
        () => {
          setErrors({
            submit: "Something went wrong. Please try again later.",
          });
        },
      );
  };

  return (
    <section id="contact-form">
      {/* CONTACT FORM */}
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-md-12 left">
            <div className="image-box">
              <div className="icon-outer">
                <div className="icon">
                  <FaMapMarkerAlt />
                </div>
              </div>
              <div className="content">
                <div className="all-office">
                  <div className="single-office">
                    <h4>Hong Kong Office</h4>
                    <p>
                      <a
                        href="https://maps.app.goo.gl/JYfLi8V7WnikB36x7"
                        target="_blank"
                      >
                        WRO GROUP LIMITED <br></br>
                        Unit 1603, 16/F The L Plaza<br></br>
                        367-375 Queen's Rd Central<br></br>
                        Sheung Wan<br></br>
                        HONG KONG
                      </a>
                    </p>
                  </div>
                  <div className="single-office">
                    <h4>India Office</h4>
                    <p>
                      <a
                        href="https://maps.app.goo.gl/ddsgrSni7TfFWbj26"
                        target="_blank"
                      >
                        WRO GROUP <br></br>
                        2nd Floor, SEBIZ Square<br></br>
                        Sector 67<br></br>
                        Mohali 160062<br></br>
                        INDIA
                      </a>
                    </p>{" "}
                  </div>
                </div>
              </div>
            </div>
            <div className="image-box">
              <div className="icon-outer">
                <div className="icon">
                  <IoMdMail />
                </div>
              </div>
              <div className="content">
                <h4>Email</h4>
                <p>
                  <a href="mailto:info@wrogroup.com">info@wrogroup.com</a>
                </p>
              </div>
            </div>
            <div className="image-box">
              <div className="icon-outer">
                <div className="icon">
                  <FaPhone />
                </div>
              </div>
              <div className="content">
                <h4>Phone Number</h4>
                <p>
                  <a href="tel:+852 9379 5095">+852 9379 5095 (HK)</a>
                  <br></br>
                  <a href="tel:+91 98782 04255">+91 98782 04255 (IN)</a>
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-12 right">
            <h2>Tell Us About Your Project Requirements</h2>

            <form ref={form} onSubmit={sendEmail} className="contact-form">
              <div className="row">
                <div className="left-input">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="user_name"
                    placeholder="John Smith"
                  />
                  {errors.user_name && (
                    <p className="error">{errors.user_name}</p>
                  )}
                </div>

                <div className="right-input">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="user_tel"
                    placeholder="012345-69875"
                  />
                  {errors.user_tel && (
                    <p className="error">{errors.user_tel}</p>
                  )}
                </div>
              </div>

              <div className="row">
                <div className="left-input">
                  <label>Email</label>
                  <input
                    type="email"
                    name="user_email"
                    placeholder="Abc@gmail.com"
                  />
                  {errors.user_email && (
                    <p className="error">{errors.user_email}</p>
                  )}
                </div>

                <div className="right-input">
                  <label>Service</label>
                  <select name="services">
                    <option value="">-- Select a Service --</option>
                    <option value="Sourcing">Sourcing</option>
                    <option value="Supply Chain Management">
                      Supply Chain Management
                    </option>
                    <option value="Maintenance & Upgrade">
                      Maintenance & Upgrade
                    </option>
                    <option value="Consulting & Development">
                      Consulting & Development
                    </option>
                    <option value="Product Development">
                      Product Development
                    </option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.services && (
                    <p className="error">{errors.services}</p>
                  )}
                </div>
              </div>

              <div className="row textarea">
                <label>How we can help you?</label>
                <textarea
                  placeholder="What's in your mind"
                  name="message"
                ></textarea>
                {errors.message && <p className="error">{errors.message}</p>}
              </div>
              {/* ✅ GOOGLE RECAPTCHA */}
              <ReCAPTCHA
                sitekey="6LcCSw0sAAAAAKR-eRyDWwo3aqJXJhRq1TunfrUk"
                onChange={(value) => setCaptchaValue(value)}
              />

              {errors.captcha && <p className="error">{errors.captcha}</p>}
              {errors.submit && <p className="error">{errors.submit}</p>}
              {successMsg && <p className="success">{successMsg}</p>}

              <button type="submit" className="common-btn">
                Submit
                <span>
                  <GoArrowRight />
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
