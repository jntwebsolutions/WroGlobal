"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";
import { LuCircleCheckBig } from "react-icons/lu";
import { FaMedal } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineOnDeviceTraining } from "react-icons/md";
import { HiClipboardDocumentCheck } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { GiGlowingHands } from "react-icons/gi";
import { motion } from "framer-motion";
import Faq from "../common/faq";
import CTA from "../common/cta";
import "./industrial-systems-and-solutions/style.css";

const IndustrialPage = ({
  image,
  className,
  bannerTitle,
  bannerDesc,
  breadcrumb,
  nextGen,
  dependable,
  completeSolutions,
  advancedTech,
  globalSafety,
}) => {
  return (
    <div id="core-trade-area-inner" className={className}>
      {/* COMMON BANNER */}
      <section id="common-banner" className="bgimg">
        {/* Animated Background */}
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ position: "absolute", inset: 0 }}
        >
          <Image
            src={image}
            alt={bannerTitle}
            fill
            priority
            fetchPriority="high"
            className="banner-img"
            sizes="100vw"
          />
        </motion.div>
        {/* Gradient Overlay */}
        <div className="banner-overlay" />
        {/* Content */}
        <div className="container banner-content">
          <motion.div
            className="row"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
          >
            <h1>{bannerTitle}</h1>

            {bannerDesc && <p className="textdesc">{bannerDesc}</p>}

            {breadcrumb?.length > 0 && (
              <ul className="breadcrumb">
                {breadcrumb.map((item, i) => (
                  <li key={i}>
                    {item.href ? (
                      <Link href={item.href}>{item.label}</Link>
                    ) : (
                      <span>{item.label}</span>
                    )}
                    {i !== breadcrumb.length - 1 && " / "}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>
      </section>

      {/* NEXT-GEN SECTION */}
      <section id="next-gen">
        <div className="container mobile-space-remove">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <Image src={nextGen.img} alt={nextGen.alt} title={nextGen.alt} />
            </div>
            <div className="col-lg-6 col-md-12 right">
              <h2 className="main-head">{nextGen.title}</h2>
              <p className="textdesc">{nextGen.desc}</p>
              <Link href={nextGen.btnLink} className="common-btn get-a-quote">
                {nextGen.btnText}{" "}
                <span>
                  <GoArrowRight />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DEPENDABLE EQUIPMENT SERVICES */}
      <section id="dependable-equipment-services">
        <div className="container mobile-space-remove">
          <div className="row">
            <div className="col-lg-6 col-md-12 left">
              <h2 className="main-head">{dependable.title}</h2>
              <p className="textdesc">{dependable.desc}</p>
              <p className="textdesc">
                <b>Key Benefits:</b>
              </p>
              <ul>
                {dependable.benefits?.map((item, i) => (
                  <li key={i}>
                    <span>
                      <LuCircleCheckBig />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-3 col-md-6 left-img">
              <Image src={dependable.leftImg} alt="left" />
            </div>
            <div className="col-lg-3 col-md-6 right-img">
              <Image src={dependable.rightImg} alt="right" />
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE EQUIPMENT SOLUTIONS */}
      <section id="complete-equipment-solutions">
        <div className="container mobile-space-remove">
          <div className="row">
            <div className="col-lg-6 col-md-12 left">
              <h2 className="main-head">{completeSolutions.title}</h2>
              <Image src={completeSolutions.img} alt={completeSolutions.alt} />
            </div>
            <div className="col-lg-6 col-md-12 right">
              {completeSolutions.descs?.map((p, i) => (
                <p key={i} className="textdesc">
                  {p}
                </p>
              ))}
              <div className="row">
                {completeSolutions.boxes?.map((box, i) => (
                  <div key={i} className="col-md-6">
                    <div className="box">
                      <h4>{box.title}</h4>
                      <p className="textdesc">{box.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADVANCED TECHNOLOGY & AUTOMATION */}
      <section id="advanced-technology-automation">
        <div className="container mobile-space-remove">
          <div className="row top-head">
            <h2 className="main-head">{advancedTech.title}</h2>
            <p className="textdesc">{advancedTech.intro}</p>
          </div>
          <div className="row column-reverse">
            <div className="col-lg-6 col-md-12">
              <Image src={advancedTech.img} alt={advancedTech.alt} />
            </div>
            <div className="col-lg-6 col-md-12 right">
              {advancedTech.descs?.map((p, i) => (
                <p key={i} className="textdesc">
                  {p}
                </p>
              ))}
              <ul>
                {advancedTech.points?.map((p, i) => (
                  <li key={i}>
                    <span>
                      <LuCircleCheckBig />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL SAFETY */}
      <section id="global-safety">
        <div className="container mobile-space-remove">
          <div className="row top-head">
            <h2 className="main-head">{globalSafety.title}</h2>
            <p className="textdesc">{globalSafety.intro}</p>
          </div>
          <div className="row">
            {globalSafety.boxes?.map((box, i) => (
              <div key={i} className={box.className}>
                <div className="box">
                  <div className="icon">{box.icon}</div>
                  <div className="content">
                    <h3>{box.title}</h3>
                    <p className="textdesc">{box.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}

      <CTA />
    </div>
  );
};

export default IndustrialPage;
