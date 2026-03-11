"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./style.css";

import logo from "../assests/WRO Group Logo Final.svg";
import linkedin from "../assests/linkedin.svg";
import { FaPhone } from "react-icons/fa6";
import { GoArrowRight } from "react-icons/go";
import { IoMdMail } from "react-icons/io";
import { RxHamburgerMenu } from "react-icons/rx";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  // Desktop dropdowns
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Mobile menu
  const [mobileOpen, setMobileOpen] = useState(false);

  // Mobile dropdowns state
  const [mobileDropdowns, setMobileDropdowns] = useState({
    core: false,
    services: false,
  });

  const ddRef = useRef(null);
  const servicesRef = useRef(null);

  // Close desktop dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (ddRef.current && !ddRef.current.contains(e.target)) setOpen(false);
      if (servicesRef.current && !servicesRef.current.contains(e.target))
        setServicesOpen(false);
    }

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div id="main-header">
      {/* TOP HEADER */}
      <div className="top-header">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-7 mail">
              <ul>
                <li>
                  <span className="icon">
                    <IoMdMail />
                  </span>
                  <a href="mailto:info@wrogroup.com">
                    <span className="text">info@wrogroup.com</span>
                  </a>
                </li>
                <li>
                  <span className="icon">
                    <FaPhone />
                  </span>
                  <a href="tel:+852 9379 5095">
                    <span className="text">+852 9379 5095</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-lg-6 col-md-5 right">
              <ul>
                <li>
                  <a
                    href="https://www.linkedin.com/company/wro-group/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image src={linkedin} alt="linkedin" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM HEADER */}
      <div className="bottom-header">
        <div className="container">
          <div className="row header-row">
            {/* Logo */}
            <div className="col-lg-3 col-sm-6 col-6 img">
              <Link href="/">
                <Image src={logo} alt="logo" priority />
              </Link>
            </div>

            {/* DESKTOP MENU */}
            <div className="col-lg-6 d-none d-lg-block menu-list">
              <ul className="menu">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about-us/">About Us</Link>
                </li>

                {/* CORE TRADE AREA */}
                <li
                  ref={ddRef}
                  className={`dropdown ${open ? "open" : ""}`}
                  onMouseEnter={() => setOpen(true)}
                  onMouseLeave={() => setOpen(false)}
                >
                  <div className="trigger-wrapper">
                    <Link href="/core-trade-area/">Core Trade Area</Link>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpen(!open);
                      }}
                    >
                      ▾
                    </button>
                  </div>

                  {open && (
                    <ul className="submenu">
                      <li>
                        <Link href="/core-trade-area/industrial-systems-and-solutions/">
                          Industrial Systems and Solutions
                        </Link>
                      </li>
                      <li>
                        <Link href="/core-trade-area/electronics-and-automation/">
                          Electronics and Automation
                        </Link>
                      </li>
                      <li>
                        <Link href="/core-trade-area/automotive-and-mobility/">
                          Automotive and Mobility
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>

                {/* SERVICES */}
                <li
                  ref={servicesRef}
                  className={`dropdown ${servicesOpen ? "open" : ""}`}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <div className="trigger-wrapper">
                    <Link href="/services/">Services</Link>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setServicesOpen(!servicesOpen);
                      }}
                    >
                      ▾
                    </button>
                  </div>

                  {servicesOpen && (
                    <ul className="submenu">
                      <li>
                        <Link href="/services/sourcing-and-procurement">
                          Sourcing & Procurement
                        </Link>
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
                  )}
                </li>

                <li>
                  <Link href="/contact-us/">Contact Us</Link>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="col-lg-3 btns d-none d-lg-block">
              <Link href="/contact-us/" className="common-btn">
                Consult With Our Team <GoArrowRight />
              </Link>
            </div>

            {/* MOBILE HAMBURGER */}
            <div className="col-6 d-lg-none hamburger-outer">
              <button className="hamburger" onClick={() => setMobileOpen(true)}>
                <RxHamburgerMenu />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <button className="close-btn" onClick={() => setMobileOpen(false)}>
              ✕
            </button>

            <ul>
              <li>
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  Home
                </Link>
              </li>

              <li>
                <Link href="/about-us/" onClick={() => setMobileOpen(false)}>
                  About Us
                </Link>
              </li>

              {/* Core Trade Area */}
              <li>
                <div className="mobile-dropdown-header">
                  <Link
                    href="/core-trade-area/"
                    onClick={() => setMobileOpen(false)}
                    className="mobile-dropdown-link"
                  >
                    Core Trade Area
                  </Link>
                  <button
                    className="arrow-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMobileDropdowns((prev) => ({
                        ...prev,
                        core: !prev.core,
                      }));
                    }}
                  >
                    ▾
                  </button>
                </div>
                <AnimatePresence>
                  {mobileDropdowns.core && (
                    <motion.ul
                      className="mobile-dropdown-list"
                      initial={{ scaleY: 0, opacity: 0 }}
                      animate={{ scaleY: 1, opacity: 1 }}
                      exit={{ scaleY: 0, opacity: 0 }}
                      transformOrigin="top"
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <li>
                        <Link
                          href="/core-trade-area/industrial-systems-and-solutions/"
                          onClick={() => setMobileOpen(false)}
                        >
                          Industrial Systems and Solutions
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/core-trade-area/electronics-and-automation/"
                          onClick={() => setMobileOpen(false)}
                        >
                          Electronics and Automation
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/core-trade-area/automotive-and-mobility/"
                          onClick={() => setMobileOpen(false)}
                        >
                          Automotive and Mobility
                        </Link>
                      </li>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>

              {/* Services */}
              <li>
                <div className="mobile-dropdown-header">
                  <Link
                    href="/services/"
                    onClick={() => setMobileOpen(false)}
                    className="mobile-dropdown-link"
                  >
                    Services
                  </Link>
                  <button
                    className="arrow-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMobileDropdowns((prev) => ({
                        ...prev,
                        services: !prev.services,
                      }));
                    }}
                  >
                    ▾
                  </button>
                </div>
                <AnimatePresence>
                  {mobileDropdowns.services && (
                    <motion.ul
                      className="mobile-dropdown-list"
                      initial={{ scaleY: 0, opacity: 0 }}
                      animate={{ scaleY: 1, opacity: 1 }}
                      exit={{ scaleY: 0, opacity: 0 }}
                      transformOrigin="top"
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <li>
                        <Link
                          href="/services/sourcing/"
                          onClick={() => setMobileOpen(false)}
                        >
                          Sourcing
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/services/supply-chain-management/"
                          onClick={() => setMobileOpen(false)}
                        >
                          Supply Chain Management
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/services/maintenance-and-upgrade/"
                          onClick={() => setMobileOpen(false)}
                        >
                          Maintenance & Upgrade
                        </Link>
                      </li>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link href="/contact-us/" onClick={() => setMobileOpen(false)}>
                  Contact Us
                </Link>
              </li>
            </ul>

            <Link
              href="/contact-us/"
              className="common-btn mobile-btn"
              onClick={() => setMobileOpen(false)}
            >
              Consult With Our Team
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Header;
