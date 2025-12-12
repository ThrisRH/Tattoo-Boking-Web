import React, { useRef, useEffect, useState } from "react";
import Button from "../../../../components/button";

// true = image on left (slide from left), false = image on right

const ArtistContainer = ({ name, introduce, side = true, src }) => {
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Classes for sliding animation
  const imageBase =
    "w-[320px] h-[372px] object-cover transition-transform duration-700 ease-out transform";
  const contentBase =
    "flex flex-1 flex-col gap-6 justify-center transition-transform duration-700 ease-out transform";

  const imageClass = side
    ? `${imageBase} ${
        visible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
      }`
    : `${imageBase} ${
        visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
      }`;

  const contentClass = side
    ? `${contentBase} ${
        visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
      }`
    : `${contentBase} ${
        visible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
      }`;

  return (
    <div ref={containerRef} className="content w-full flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row content-card w-full gap-[72px] items-center">
        {side && <img className={imageClass} src={src} alt="artist" />}

        <div
          className={`${contentClass} ${side ? "items-start" : "items-end"}`}
        >
          <p className="body1 text-primary">{name}</p>
          <p className="body2 text-[#D9D9D9] text-justify">{introduce}</p>
          <Button variant="line" name={"Xem thêm"} />
        </div>

        {!side && <img className={imageClass} src={src} alt="artist" />}
      </div>
    </div>
  );
};

export default ArtistContainer;
