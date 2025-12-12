import React from "react";
import Marker from "../../../svg/marker.js";
import Phone from "../../../svg/phone.js";
import Fb from "../../../svg/fb.js";

import Button from "../../../components/button.jsx";
import ICandText from "../../../components/icon-text.jsx";

const HeroSection = () => {
  return (
    <div className="container flex justify-end w-full">
      <div className="introduce-Container flex w-full md:w-[60%] lg:w-[55%] min-h-[60vh] lg:min-h-[70vh] items-center py-8 md:py-12 lg:py-20 md:px-0 relative overflow-hidden">
        {/* Decorative floating accent */}
        <div className="flex flex-col w-full introduce-Content gap-[32px] relative z-10">
          <div className="flex title justify-center">
            <p
              className="text-[24px] md:text-[32px] animate-fadeUp"
              style={{ animationDelay: "0.05s" }}
            >
              Đánh thức <span className="text-[#FEAE3F]">cá tính</span> <br />{" "}
              Với từng <span className="text-[#FEAE3F]">nét mực.</span>
            </p>
          </div>
          <div className="flex description ">
            <p
              className="body3 align-middle text-justify leading-6 animate-fadeUp"
              style={{ animationDelay: "0.15s" }}
            >
              Tại <span className="text-primary font-bold">Neki’s Tattoo</span>,
              chúng tôi hiểu rằng mỗi hình xăm không chỉ là một tác phẩm nghệ
              thuật mà còn là một phần của câu chuyện cá nhân. Với đội ngũ thợ
              xăm chuyên nghiệp và giàu kinh nghiệm, chúng tôi cam kết mang đến
              cho bạn những thiết kế độc đáo và chất lượng nhất.
            </p>
          </div>
          <ul className="flex flex-col contact-list w-full gap-3">
            <li
              className="item3 w-full animate-fadeUp"
              style={{ animationDelay: "0.25s" }}
            >
              <ICandText
                icon={<Marker />}
                name={" Địa chỉ: 56/1 Gò Ô Môi , Quận 7, TP. Hồ Chí Minh"}
              />
            </li>
            <li
              className="item3 w-full animate-fadeUp"
              style={{ animationDelay: "0.35s" }}
            >
              <ICandText icon={<Phone />} name={"+84 389105492"} />
            </li>
            <li
              className="item3 w-full animate-fadeUp"
              style={{ animationDelay: "0.45s" }}
            >
              <ICandText
                icon={<Fb />}
                name={"https://www.facebook.com/kaaneeki (Quan Vân Trường)"}
              />
            </li>
          </ul>
          <div className="flex flex-row button-container gap-4 w-full justify-center">
            <div className="transform-gpu hover:-translate-y-1 transition-all duration-300">
              <Button variant="solid" id={"booking"} name={"Đặt lịch"} />
            </div>
            <div className="animate-cta">
              <Button variant="line" name={"Thư viện"} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .introduce-Container::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeUp { opacity: 0; animation: fadeUp 600ms ease-out forwards; }

        @keyframes pulseCta {
          0% { transform: scale(1); }
          50% { transform: scale(1.02); }
          100% { transform: scale(1); }
        }
        .animate-cta { display: inline-block; animation: pulseCta 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default HeroSection;
