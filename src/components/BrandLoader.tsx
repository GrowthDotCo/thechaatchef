"use client";

import { useEffect, useState } from "react";

export default function BrandLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;
    let removeTimer: ReturnType<typeof setTimeout>;

    const finishLoading = () => {
      hideTimer = setTimeout(() => {
        setLeaving(true);
        removeTimer = setTimeout(() => setVisible(false), 500);
      }, 650);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      window.removeEventListener("load", finishLoading);
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`brand-loader${leaving ? " brand-loader--leaving" : ""}`} role="status" aria-label="Loading The Chaat Chef & Co.">
      <div className="brand-loader__content">
        <div className="brand-loader__mark">
          <span className="brand-loader__orbit" />
          <img src="/assets/chaat-chef-mark.svg" alt="" />
        </div>
        <p>THE CHAAT CHEF <span>&amp; CO.</span></p>
        <div className="brand-loader__track"><span /></div>
        <small>PREPARING SOMETHING DELICIOUS</small>
      </div>
    </div>
  );
}
