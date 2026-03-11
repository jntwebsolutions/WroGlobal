"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import "./style.css";

const CommonBanner = ({ title, description, image, breadcrumb = [] }) => {
  return (
    <section id="common-banner">
      {/* Animated Background Image */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{ position: "absolute", inset: 0 }}
      >
        <Image
          src={image}
          alt={title}
          fill
          priority
          fetchPriority="high"
          className="banner-img"
          sizes="100vw"
        />
      </motion.div>

      {/* Content */}
      <div className="container banner-content">
        <motion.div
          className="row"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          <h1>{title}</h1>

          {description && <p className="textdesc">{description}</p>}

          {breadcrumb.length > 0 && (
            <ul className="breadcrumb">
              {breadcrumb.map((item, index) => (
                <li key={index} className={item.active ? "active" : ""}>
                  {item.href ? (
                    <Link href={item.href}>{item.label}</Link>
                  ) : (
                    item.label
                  )}
                  {index !== breadcrumb.length - 1 && " / "}
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default CommonBanner;
