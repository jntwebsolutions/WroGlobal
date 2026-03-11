"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import LoaderImage from "./assests/loader-logo.svg";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 120000);

    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 121000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`global-loader ${fadeOut ? "fade-out" : ""}`}>
      <div className="spinner">
        <Image
          src={LoaderImage}
          alt="Loader"
          width={120}
          height={120}
          priority
        />
      </div>
    </div>
  );
}
