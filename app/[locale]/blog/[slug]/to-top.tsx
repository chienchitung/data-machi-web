"use client";

import { useEffect, useState } from "react";

/* Shown once the reader is well into the article, hidden again at the
   footer, which has its own back-to-top link. */
export function ToTopButton({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const footer = document.querySelector("footer");
      const footerInView = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
      setVisible(window.scrollY > window.innerHeight && !footerInView);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <button
      type="button"
      className={`article-to-top${visible ? " is-visible" : ""}`}
      aria-label={label}
      title={label}
      onClick={() => window.scrollTo({ top: 0 })}
    >
      <span aria-hidden="true" />
    </button>
  );
}
