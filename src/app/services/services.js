"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaMedal } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineOnDeviceTraining } from "react-icons/md";
import { HiClipboardDocumentCheck } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { GiGlowingHands } from "react-icons/gi";
import Faq from "../common/faq";
import CTA from "../common/cta";
import "./sourcing-and-procurement/style.css";

const SourcingPage = ({
  image,
  className,
  banner,
  smartSourcing,
  boxes,
  whyChoose,
  whyMatters,
  process,
}) => {
  return (
    <div id="services-inner" className={className}>
      {/* COMMON BANNER */}
      <section
        id="common-banner"
        className="bgimg"
        style={{ position: "relative", overflow: "hidden" }}
      >
        {/* Animated Background Image */}
        {image && (
          <motion.div
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Image
              src={image}
              alt={banner?.title || "Banner Image"}
              fill
              priority
              fetchPriority="high"
              sizes="100vw"
              className="banner-img"
            />
          </motion.div>
        )}

        {/* Gradient Overlay */}
        <div
          className="banner-overlay"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0.8))",
          }}
        />

        {/* Content */}
        <div
          className="container banner-content"
          style={{ position: "relative", zIndex: 3 }}
        >
          <motion.div
            className="row"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
          >
            <h1>{banner?.title}</h1>

            {banner?.desc && <p className="textdesc">{banner.desc}</p>}

            {banner?.breadcrumb?.length > 0 && (
              <ul className="breadcrumb">
                {banner.breadcrumb.map((item, i) => (
                  <li key={i}>
                    {item.href ? (
                      <Link href={item.href}>{item.label}</Link>
                    ) : (
                      <span>{item.label}</span>
                    )}
                    {i !== banner.breadcrumb.length - 1 && " / "}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>
      </section>
      {/* SMART SOURCING */}
      <section id="smart-sourcing">
        <div className="container mobile-space-remove">
          <div className="row top-head">
            <h2 className="main-head">{smartSourcing.title}</h2>
            <p className="textdesc">{smartSourcing.desc}</p>
          </div>
          <div className="row">
            <div className="col-md-6 left">
              <Image
                src={smartSourcing.leftImg}
                alt={smartSourcing.leftAlt}
                title={smartSourcing.leftAlt}
              />
            </div>
            <div className="col-md-6 right">
              <h2 className="main-head">{smartSourcing.rightTitle}</h2>
              <p className="textdesc">{smartSourcing.rightDesc}</p>
            </div>
          </div>
        </div>
      </section>
      {/* BOXES */}
      <section id="boxes">
        <div className="container mobile-space-remove">
          <div className="row">
            {boxes?.map((box, i) => (
              <div key={i} className={`col-md-4 ${box.position}`}>
                <div className="box">
                  {box.icon && <div className="icon">{box.icon}</div>}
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
      {/* WHY CHOOSE */}
      <section id="why-choose">
        <div className="container mobile-space-remove">
          <div className="row top-head">
            <h2 className="main-head">{whyChoose.title}</h2>
            <p className="textdesc">{whyChoose.desc}</p>
          </div>
          <div className="row">
            {whyChoose.items?.map((item, i) => (
              <div key={i} className={`col-md-4 ${item.position}`}>
                <div className="box">
                  <div className="content">
                    {item.number && <h4>{item.number}</h4>}
                    <h3>{item.title}</h3>
                  </div>
                  <p className="textdesc">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* WHY SOURCING MATTERS */}
      <section id="why-sourcing-matters">
        <div className="container mobile-space-remove">
          <div className="row">
            <div className="col-md-6 left">
              <h2 className="main-head">{whyMatters.title}</h2>
              <p className="textdesc">{whyMatters.desc}</p>

              {whyMatters.progressBars?.map((bar, i) => (
                <div key={i} className="prograss-bar-inner">
                  <div className="top">
                    <h3>{bar.title}</h3>
                    <h4>{bar.percent}</h4>
                  </div>
                  <div className="progress" style={{ height: "7px" }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: bar.width }}
                      aria-valuenow={parseInt(bar.width)}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-md-6">
              <Image
                src={whyMatters.img}
                alt={whyMatters.alt}
                title={whyMatters.alt}
              />
            </div>
          </div>
        </div>
      </section>
      {/* PROCESS */}
      <section id="our-sourcing-process">
        <div className="container mobile-space-remove">
          <div className="row top-head">
            <h2 className="main-head">{process.title}</h2>
            <p className="textdesc">{process.desc}</p>
          </div>
          <div className="row">
            {process.steps?.map((step, i) => (
              <div key={i} className={`col-md-6 ${step.position}`}>
                <div className={`commitment-box ${step.color}`}>
                  <h4>{step.title}</h4>
                  <p className="textdesc">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/*CTA */}
      <CTA />
    </div>
  );
};

export default SourcingPage;
