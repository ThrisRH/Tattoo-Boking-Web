import React from "react";

import contentbg from "../image/contentbg.png";

const ImgContainer = (props) => {
  return (
    <>
      {/* Nếu responsive từ md trở lên thì hiển thị card này */}
      <div className="grid grid-cols-4 w-[383px] gap-3">
        <div className="col-span-4 h-[320px] w-full">
          <img
            className="object-none w-full h-full"
            src={props.Art2}
            alt="Large"
          />
        </div>

        {/* 4 ảnh nhỏ */}
        {[props.Art2, props.Art1, props.Art1, props.Art1].map((img, i) => (
          <img
            key={i}
            className="w-full object-cover"
            src={img}
            alt={`Small ${i}`}
          />
        ))}
      </div>
    </>
  );
};

export default ImgContainer;
